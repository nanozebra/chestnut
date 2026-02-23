import { useState } from 'react';
import { ModuleShell } from './ModuleShell';

export function AssistantPanel({ summary, onQuery }) {
  const [prompt, setPrompt] = useState('Create task in Nexus Gateway for Alex by Friday');
  const [result, setResult] = useState(null);

  async function submit(event) {
    event.preventDefault();
    const data = await onQuery(prompt);
    setResult(data);
  }

  return (
    <ModuleShell title="AI Assistant" description="Context summary and command interpretation endpoints.">
      <div className="assistant-grid">
        <div>
          <h3>Suggestions</h3>
          <ul>
            {(summary?.suggestions || []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <form onSubmit={submit} className="assistant-form">
          <textarea value={prompt} onChange={(event) => setPrompt(event.target.value)} rows={4} />
          <button type="submit">Interpret command</button>
          {result ? <pre>{JSON.stringify(result, null, 2)}</pre> : null}
        </form>
      </div>
    </ModuleShell>
  );
}
