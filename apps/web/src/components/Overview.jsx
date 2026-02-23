import { ModuleShell } from './ModuleShell';

export function Overview({ projects, tasks, insights }) {
  const completed = tasks.filter((task) => task.status === 'done').length;

  return (
    <ModuleShell
      title="Overview"
      description="Tier-1 foundation metrics from projects and planning modules."
    >
      <div className="stats-grid">
        <article>
          <h3>Projects</h3>
          <strong>{projects.length}</strong>
        </article>
        <article>
          <h3>Tasks</h3>
          <strong>{tasks.length}</strong>
        </article>
        <article>
          <h3>Completed</h3>
          <strong>{completed}</strong>
        </article>
        <article>
          <h3>Overdue</h3>
          <strong>{insights?.overdue ?? 0}</strong>
        </article>
      </div>
    </ModuleShell>
  );
}
