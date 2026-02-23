import { useEffect, useMemo, useState } from 'react';
import { api } from './api';
import { AssistantPanel } from './components/AssistantPanel';
import { IntegrationsPanel } from './components/IntegrationsPanel';
import { Overview } from './components/Overview';
import { ProjectsPanel } from './components/ProjectsPanel';
import { TasksPanel } from './components/TasksPanel';

const modules = ['overview', 'projects', 'tasks', 'assistant', 'integrations', 'documents', 'team', 'storage', 'settings'];

export default function App() {
  const [active, setActive] = useState('overview');
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [insights, setInsights] = useState(null);
  const [integrations, setIntegrations] = useState([]);
  const [error, setError] = useState('');

  async function loadAll() {
    try {
      setError('');
      const [projectsData, tasksData, summaryData, insightsData, integrationsData] = await Promise.all([
        api.listProjects(),
        api.listTasks(),
        api.aiSummary(),
        api.getTaskInsights(),
        api.listIntegrations(),
      ]);
      setProjects(projectsData);
      setTasks(tasksData);
      setSummary(summaryData);
      setInsights(insightsData);
      setIntegrations(integrationsData);
    } catch (loadError) {
      setError(loadError.message);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  const placeholder = useMemo(
    () => ({
      documents: 'Document management + versioning planned in the taxonomy.',
      team: 'Team presence and collaboration channels are scaffolded for next iteration.',
      storage: 'Storage connectors and sync map are exposed through integrations + roadmap.',
      settings: 'Security, sync mode, and theme controls can be added as dedicated forms.',
    }),
    [],
  );

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h1>Nexus Work OS</h1>
        {modules.map((module) => (
          <button
            key={module}
            type="button"
            onClick={() => setActive(module)}
            className={module === active ? 'active' : ''}
          >
            {module}
          </button>
        ))}
      </aside>
      <main className="content">
        {error ? <p className="error">{error}</p> : null}
        {active === 'overview' ? <Overview projects={projects} tasks={tasks} insights={insights} /> : null}
        {active === 'projects' ? <ProjectsPanel projects={projects} onCreate={async (payload) => { await api.createProject(payload); await loadAll(); }} /> : null}
        {active === 'tasks' ? <TasksPanel projects={projects} tasks={tasks} onCreate={async (payload) => { await api.createTask(payload); await loadAll(); }} /> : null}
        {active === 'assistant' ? <AssistantPanel summary={summary} onQuery={api.aiQuery} /> : null}
        {active === 'integrations' ? (
          <IntegrationsPanel
            integrations={integrations}
            onConnect={async (provider) => {
              await api.connectIntegration(provider);
              await loadAll();
            }}
            onDisconnect={async (provider) => {
              await api.disconnectIntegration(provider);
              await loadAll();
            }}
          />
        ) : null}
        {placeholder[active] ? (
          <section className="module-card">
            <h2>{active}</h2>
            <p>{placeholder[active]}</p>
          </section>
        ) : null}
      </main>
    </div>
  );
}
