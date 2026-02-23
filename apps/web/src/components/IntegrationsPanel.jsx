import { ModuleShell } from './ModuleShell';

const providers = ['jira', 'asana', 'trello', 'linear', 'github_issues', 'google_calendar', 'outlook'];

export function IntegrationsPanel({ integrations, onConnect, onDisconnect }) {
  return (
    <ModuleShell title="Integrations" description="Connection registry for PM and calendar providers.">
      <div className="integration-toolbar">
        {providers.map((provider) => (
          <button key={provider} type="button" onClick={() => onConnect(provider)}>
            Connect {provider}
          </button>
        ))}
      </div>
      <div className="list">
        {integrations.map((item) => (
          <article key={item.id} className="list-row">
            <strong>{item.provider}</strong>
            <span>{item.status}</span>
            <span>{item.scope.join(', ')}</span>
            <button type="button" onClick={() => onDisconnect(item.provider)}>
              Disconnect
            </button>
          </article>
        ))}
      </div>
    </ModuleShell>
  );
}
