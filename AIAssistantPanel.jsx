/**
 * Nexus AI Assistant Panel
 * Streaming chat, voice input/output, conversation history, action feedback
 */

import { useState, useRef, useEffect, useCallback } from 'react';
import { aiAPI } from '../services/api';

const QUICK_COMMANDS = [
  { label: 'Plan my sprint', icon: '📋' },
  { label: 'What\'s overdue?', icon: '⚠️' },
  { label: 'Schedule standup', icon: '📅' },
  { label: 'Summarize project', icon: '📊' },
  { label: 'Assign unowned tasks', icon: '👥' },
  { label: 'Show sync conflicts', icon: '🔄' },
];

export default function AIAssistantPanel({ c, projectId, workspaceName, isOpen, onClose }) {
  const [messages,    setMessages]    = useState([]);
  const [input,       setInput]       = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking,  setIsSpeaking]  = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [convId,      setConvId]      = useState(null);
  const [audioLevel,  setAudioLevel]  = useState(0);
  const [voiceMode,   setVoiceMode]   = useState(false);

  const messagesEndRef   = useRef(null);
  const inputRef         = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef   = useRef([]);
  const analyserRef      = useRef(null);
  const animFrameRef     = useRef(null);
  const streamAbortRef   = useRef(null);

  useEffect(() => {
    if (isOpen && !messages.length) {
      setMessages([{
        role: 'assistant',
        content: `Hello! I'm your Nexus AI assistant. I can create tasks, schedule meetings, summarize documents, and manage your workspace. What would you like to do?`,
        ts: new Date(),
      }]);
      loadSuggestions();
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const loadSuggestions = async () => {
    try {
      const { data } = await aiAPI.suggestions(projectId);
      setSuggestions(data.suggestions || []);
    } catch {}
  };

  // ─── Send Message ──────────────────────────────────────────────────
  const sendMessage = useCallback(async (text) => {
    if (!text.trim() || isStreaming) return;

    const userMsg = { role: 'user', content: text, ts: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsStreaming(true);

    // Create placeholder for streaming response
    const streamingId = Date.now();
    setMessages(prev => [...prev, { role: 'assistant', content: '', ts: new Date(), streaming: true, id: streamingId }]);

    let fullText = '';
    await aiAPI.chatStream(
      [...messages, userMsg].map(m => ({ role: m.role, content: m.content })),
      { projectId, conversationId: convId, workspaceName },
      (chunk) => {
        fullText += chunk.text;
        if (chunk.conversationId && !convId) setConvId(chunk.conversationId);
        setMessages(prev => prev.map(m =>
          m.id === streamingId ? { ...m, content: fullText } : m
        ));
      },
      async (done) => {
        setMessages(prev => prev.map(m =>
          m.id === streamingId ? { ...m, content: fullText, streaming: false, actions: done.actions } : m
        ));
        setIsStreaming(false);
        if (voiceMode) {
          await speakResponse(fullText);
        }
        loadSuggestions();
      },
      (err) => {
        setMessages(prev => prev.map(m =>
          m.id === streamingId ? { ...m, content: 'Something went wrong. Please try again.', streaming: false, error: true } : m
        ));
        setIsStreaming(false);
      }
    );
  }, [messages, isStreaming, convId, projectId, voiceMode]);

  // ─── Voice Recording ───────────────────────────────────────────────
  const startListening = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Setup analyser for waveform
      const ctx      = new AudioContext();
      const source   = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      const drawWave = () => {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);
        const avg = data.reduce((a, b) => a + b, 0) / data.length;
        setAudioLevel(avg / 128);
        animFrameRef.current = requestAnimationFrame(drawWave);
      };
      drawWave();

      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      recorder.ondataavailable = (e) => { if (e.data.size > 0) audioChunksRef.current.push(e.data); };
      recorder.onstop = async () => {
        cancelAnimationFrame(animFrameRef.current);
        setAudioLevel(0);
        stream.getTracks().forEach(t => t.stop());
        ctx.close();

        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        try {
          const { data } = await aiAPI.transcribe(blob);
          if (data.text?.trim()) {
            sendMessage(data.text);
          }
        } catch (err) {
          console.error('Transcription failed:', err);
        }
        setIsListening(false);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsListening(true);
    } catch (err) {
      console.error('Microphone access denied:', err);
    }
  };

  const stopListening = () => {
    mediaRecorderRef.current?.stop();
  };

  // ─── TTS Response ──────────────────────────────────────────────────
  const speakResponse = async (text) => {
    try {
      setIsSpeaking(true);
      // Truncate for TTS
      const truncated = text.replace(/```[\s\S]*?```/g, 'code block').slice(0, 500);
      const audioBlob = await aiAPI.speak(truncated);
      const url = URL.createObjectURL(audioBlob);
      const audio = new Audio(url);
      audio.onended = () => { setIsSpeaking(false); URL.revokeObjectURL(url); };
      await audio.play();
    } catch { setIsSpeaking(false); }
  };

  if (!isOpen) return null;

  const panelStyle = {
    position: 'fixed',
    right: 0, top: 0, bottom: 0,
    width: '420px',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: c.surfaceContainer,
    borderLeft: `1px solid ${c.outlineVariant}30`,
    boxShadow: `-8px 0 32px rgba(0,0,0,0.2)`,
    zIndex: 800,
    fontFamily: "'Google Sans', sans-serif",
  };

  return (
    <div style={panelStyle}>
      {/* Header */}
      <div style={{ padding: '16px 20px', backgroundColor: c.surfaceContainerHigh, borderBottom: `1px solid ${c.outlineVariant}20`, display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: `linear-gradient(135deg, ${c.primary}, #6B5778)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', position: 'relative' }}>
          🤖
          {isSpeaking && <div style={{ position: 'absolute', inset: '-3px', borderRadius: '50%', border: `2px solid ${c.primary}`, animation: 'pulse-ring 1s infinite' }} />}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '15px', fontWeight: 500, color: c.onSurface }}>Nexus Assistant</div>
          <div style={{ fontSize: '12px', color: isStreaming ? c.primary : c.outline }}>
            {isStreaming ? '● Thinking...' : isSpeaking ? '🔊 Speaking...' : isListening ? '🎤 Listening...' : '● Ready'}
          </div>
        </div>
        <button onClick={() => setVoiceMode(!voiceMode)}
          style={{ padding: '8px', borderRadius: '50%', border: 'none', backgroundColor: voiceMode ? c.primaryContainer : 'transparent', cursor: 'pointer' }}
          title="Toggle voice mode">
          <span style={{ fontSize: '16px' }}>{voiceMode ? '🔊' : '🔇'}</span>
        </button>
        <button onClick={onClose} style={{ padding: '8px', borderRadius: '50%', border: 'none', backgroundColor: 'transparent', cursor: 'pointer', color: c.onSurfaceVariant, fontSize: '18px' }}>✕</button>
      </div>

      {/* AI Suggestions */}
      {suggestions.length > 0 && (
        <div style={{ padding: '12px 16px', backgroundColor: c.surfaceContainerLow, borderBottom: `1px solid ${c.outlineVariant}20` }}>
          {suggestions.map((s, i) => (
            <div key={i} onClick={() => sendMessage(s.text)}
              style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', borderRadius: '8px', cursor: 'pointer', marginBottom: '4px', backgroundColor: s.type === 'warning' ? '#BA1A1A20' : c.primaryContainer + '40' }}>
              <span>{s.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
              <span style={{ fontSize: '13px', color: c.onSurface, flex: 1 }}>{s.text}</span>
            </div>
          ))}
        </div>
      )}

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {messages.map((msg, i) => (
          <MessageBubble key={i} msg={msg} c={c} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Commands */}
      <div style={{ padding: '8px 16px', display: 'flex', gap: '6px', overflowX: 'auto', borderTop: `1px solid ${c.outlineVariant}20` }}>
        {QUICK_COMMANDS.map((cmd, i) => (
          <button key={i} onClick={() => sendMessage(cmd.label)}
            style={{ padding: '6px 12px', borderRadius: '16px', border: `1px solid ${c.outlineVariant}`, backgroundColor: 'transparent', cursor: 'pointer', whiteSpace: 'nowrap', fontSize: '12px', color: c.onSurfaceVariant, display: 'flex', alignItems: 'center', gap: '4px' }}>
            {cmd.icon} {cmd.label}
          </button>
        ))}
      </div>

      {/* Voice Waveform (when listening) */}
      {isListening && (
        <div style={{ padding: '16px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px' }}>
          {Array.from({ length: 20 }, (_, i) => (
            <div key={i} style={{
              width: '4px', borderRadius: '2px',
              backgroundColor: c.primary,
              height: `${8 + Math.sin((Date.now() / 200) + i) * audioLevel * 30}px`,
              transition: 'height 0.05s',
            }} />
          ))}
        </div>
      )}

      {/* Input Area */}
      <div style={{ padding: '12px 16px', borderTop: `1px solid ${c.outlineVariant}20`, backgroundColor: c.surfaceContainerHigh }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
            placeholder="Ask me anything or give a command…"
            rows={2}
            style={{
              flex: 1, padding: '10px 14px', borderRadius: '12px',
              border: `1px solid ${c.outlineVariant}`,
              backgroundColor: c.surfaceContainerLowest,
              color: c.onSurface, fontSize: '14px', resize: 'none',
              outline: 'none', fontFamily: 'inherit', lineHeight: '1.5',
            }}
          />
          {/* Voice button */}
          <button
            onMouseDown={startListening}
            onMouseUp={stopListening}
            onTouchStart={startListening}
            onTouchEnd={stopListening}
            style={{
              width: '44px', height: '44px', borderRadius: '50%',
              border: 'none', cursor: 'pointer',
              backgroundColor: isListening ? '#BA1A1A' : c.secondaryContainer,
              color: isListening ? '#fff' : c.onSecondaryContainer,
              fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
              transform: isListening ? 'scale(1.1)' : 'scale(1)',
            }}
            title="Hold to speak"
          >
            🎤
          </button>
          {/* Send button */}
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isStreaming}
            style={{
              width: '44px', height: '44px', borderRadius: '50%',
              border: 'none', cursor: input.trim() && !isStreaming ? 'pointer' : 'default',
              backgroundColor: input.trim() && !isStreaming ? c.primary : c.surfaceContainerHigh,
              color: input.trim() && !isStreaming ? c.onPrimary : c.outline,
              fontSize: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
          >
            ↑
          </button>
        </div>
        <div style={{ fontSize: '11px', color: c.outline, marginTop: '6px', textAlign: 'center' }}>
          Hold 🎤 to speak · Enter to send · Shift+Enter for new line
        </div>
      </div>

      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(1); opacity: 1; }
          100% { transform: scale(1.3); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function MessageBubble({ msg, c }) {
  const isUser = msg.role === 'user';
  return (
    <div style={{ display: 'flex', gap: '10px', flexDirection: isUser ? 'row-reverse' : 'row', alignItems: 'flex-start' }}>
      <div style={{
        width: '30px', height: '30px', borderRadius: '50%', flexShrink: 0,
        backgroundColor: isUser ? c.primaryContainer : c.secondaryContainer,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px',
      }}>
        {isUser ? '👤' : '🤖'}
      </div>
      <div style={{ maxWidth: '85%' }}>
        <div style={{
          padding: '12px 14px', borderRadius: isUser ? '18px 4px 18px 18px' : '4px 18px 18px 18px',
          backgroundColor: isUser ? c.primaryContainer : c.surfaceContainerHigh,
          color: isUser ? c.onPrimaryContainer : c.onSurface,
          fontSize: '14px', lineHeight: '1.6',
          boxShadow: `0 1px 4px rgba(0,0,0,0.1)`,
        }}>
          {msg.streaming ? (
            <span>{msg.content}<span style={{ display: 'inline-block', width: '8px', height: '14px', backgroundColor: c.primary, marginLeft: '2px', animation: 'blink 1s infinite' }} /></span>
          ) : (
            <MessageContent content={msg.content} c={c} />
          )}
        </div>
        {/* Action results */}
        {msg.actions?.length > 0 && (
          <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {msg.actions.map((a, i) => (
              <div key={i} style={{ padding: '6px 10px', borderRadius: '8px', backgroundColor: a.error ? '#BA1A1A20' : '#1B8C6E20', fontSize: '12px', color: a.error ? '#BA1A1A' : '#1B8C6E', display: 'flex', gap: '6px', alignItems: 'center' }}>
                <span>{a.error ? '⚠️' : '✓'}</span>
                <span>{a.action}: {a.result?.created?.title || a.result?.updated?.title || (a.error ? 'Failed' : 'Done')}</span>
              </div>
            ))}
          </div>
        )}
        <div style={{ fontSize: '10px', color: c.outline, marginTop: '4px', textAlign: isUser ? 'right' : 'left' }}>
          {msg.ts?.toLocaleTimeString?.([], { hour: '2-digit', minute: '2-digit' }) || ''}
        </div>
      </div>
      <style>{`@keyframes blink { 0%,100% { opacity: 1; } 50% { opacity: 0; } }`}</style>
    </div>
  );
}

function MessageContent({ content, c }) {
  // Simple markdown-like renderer for bold, code, lists
  const lines = content.split('\n');
  return (
    <div>
      {lines.map((line, i) => {
        if (line.startsWith('```')) return null;
        if (line.startsWith('- ') || line.startsWith('• ')) {
          return <div key={i} style={{ display: 'flex', gap: '6px', marginTop: '2px' }}><span>•</span><span>{line.slice(2)}</span></div>;
        }
        if (line.startsWith('**') && line.endsWith('**')) {
          return <div key={i} style={{ fontWeight: 600, marginTop: '4px' }}>{line.slice(2, -2)}</div>;
        }
        if (line.startsWith('`') && line.endsWith('`')) {
          return <code key={i} style={{ backgroundColor: c.surfaceContainerHighest, padding: '1px 6px', borderRadius: '4px', fontFamily: 'monospace', fontSize: '13px' }}>{line.slice(1, -1)}</code>;
        }
        return <div key={i} style={{ marginTop: i > 0 && line === '' ? '8px' : 0 }}>{line}</div>;
      })}
    </div>
  );
}
