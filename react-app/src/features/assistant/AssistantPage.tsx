import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export function AssistantPage() {
  const [suggestions, setSuggestions] = useState<Array<{ text: string; type: string }>>([]);

  useEffect(() => {
    api.aiSuggestions().then((data) => setSuggestions(data.suggestions)).catch(() => setSuggestions([]));
  }, []);

  return (
    <div>
      <h1>AI Assistant</h1>
      {suggestions.map((item, idx) => (
        <div className="card" key={idx}>{item.type}: {item.text}</div>
      ))}
    </div>
  );
}
