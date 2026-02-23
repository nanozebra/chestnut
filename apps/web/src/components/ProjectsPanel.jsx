import { useState } from 'react';
import { ModuleShell } from './ModuleShell';

const initial = {
  name: '',
  description: '',
  status: 'active',
  priority: 'high',
  storageType: 'gateway',
};

export function ProjectsPanel({ projects, onCreate }) {
  const [form, setForm] = useState(initial);

  function submit(event) {
    event.preventDefault();
    onCreate(form);
    setForm(initial);
  }

  return (
    <ModuleShell title="Projects" description="Project cards with status, priority, and storage type.">
      <form className="inline-form" onSubmit={submit}>
        <input
          value={form.name}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          placeholder="Project name"
          required
        />
        <input
          value={form.description}
          onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
          placeholder="Description"
          required
        />
        <button type="submit">Add Project</button>
      </form>
      <div className="list">
        {projects.map((project) => (
          <article key={project.id} className="list-row">
            <strong>{project.name}</strong>
            <span>{project.status}</span>
            <span>{project.priority}</span>
            <span>{project.storageType}</span>
          </article>
        ))}
      </div>
    </ModuleShell>
  );
}
