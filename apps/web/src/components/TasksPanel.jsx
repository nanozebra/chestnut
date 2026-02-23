import { useMemo, useState } from 'react';
import { ModuleShell } from './ModuleShell';

const template = {
  title: '',
  projectId: '',
  type: 'task',
  status: 'backlog',
  priority: 'medium',
  assignee: '',
};

export function TasksPanel({ tasks, projects, onCreate }) {
  const [form, setForm] = useState(template);
  const options = useMemo(() => projects.map((project) => ({ value: project.id, label: project.name })), [projects]);

  function submit(event) {
    event.preventDefault();
    onCreate(form);
    setForm((prev) => ({ ...template, projectId: prev.projectId }));
  }

  return (
    <ModuleShell title="Tasks & Planning" description="Lifecycle, hierarchy, assignee and blocker-aware task management.">
      <form className="inline-form" onSubmit={submit}>
        <select
          value={form.projectId}
          onChange={(event) => setForm((prev) => ({ ...prev, projectId: event.target.value }))}
          required
        >
          <option value="">Project</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <input
          value={form.title}
          onChange={(event) => setForm((prev) => ({ ...prev, title: event.target.value }))}
          placeholder="Task title"
          required
        />
        <input
          value={form.assignee}
          onChange={(event) => setForm((prev) => ({ ...prev, assignee: event.target.value }))}
          placeholder="Assignee"
        />
        <button type="submit">Add Task</button>
      </form>
      <div className="list">
        {tasks.map((task) => (
          <article key={task.id} className="list-row">
            <strong>{task.title}</strong>
            <span>{task.type}</span>
            <span>{task.status}</span>
            <span>{task.priority}</span>
            <span>{task.assignee || 'unassigned'}</span>
          </article>
        ))}
      </div>
    </ModuleShell>
  );
}
