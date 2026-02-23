import { PropsWithChildren } from 'react';
import { NavLink } from 'react-router-dom';

const items = [
  ['overview', 'Overview'],
  ['projects', 'Projects'],
  ['tasks', 'Tasks'],
  ['documents', 'Documents'],
  ['team', 'Team'],
  ['storage', 'Storage'],
  ['configs', 'Configs'],
  ['deploy', 'Deploy'],
  ['settings', 'Settings'],
  ['assistant', 'AI Assistant'],
];

export function Shell({ children }: PropsWithChildren) {
  return (
    <div className="app-shell">
      <aside className="nav">
        <h3>Nexus Work OS</h3>
        {items.map(([to, label]) => (
          <NavLink key={to} to={`/${to}`}>
            {label}
          </NavLink>
        ))}
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
