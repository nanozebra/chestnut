const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api';

async function get<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`);
  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }
  return response.json() as Promise<T>;
}

export const api = {
  health: () => get<{ status: string; ts: string }>('/health'),
  projects: () => get<{ projects: Array<{ id: string; name: string; status: string }> }>('/projects'),
  tasks: () => get<{ tasks: Array<{ id: string; title: string; status: string }> }>('/tasks'),
  documents: () => get<{ documents: Array<{ id: string; title: string; type: string }> }>('/documents'),
  aiSuggestions: () => get<{ suggestions: Array<{ text: string; type: string }> }>('/ai/suggestions'),
};
