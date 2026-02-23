import { Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from '../components/layout/Shell';
import { OverviewPage } from '../features/overview/OverviewPage';
import { ProjectsPage } from '../features/projects/ProjectsPage';
import { TasksPage } from '../features/tasks/TasksPage';
import { DocumentsPage } from '../features/documents/DocumentsPage';
import { TeamPage } from '../features/team/TeamPage';
import { StoragePage } from '../features/storage/StoragePage';
import { ConfigsPage } from '../features/configs/ConfigsPage';
import { DeployPage } from '../features/deploy/DeployPage';
import { SettingsPage } from '../features/settings/SettingsPage';
import { AssistantPage } from '../features/assistant/AssistantPage';

export function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Navigate to="/overview" replace />} />
        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/tasks" element={<TasksPage />} />
        <Route path="/documents" element={<DocumentsPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/storage" element={<StoragePage />} />
        <Route path="/configs" element={<ConfigsPage />} />
        <Route path="/deploy" element={<DeployPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/assistant" element={<AssistantPage />} />
      </Routes>
    </Shell>
  );
}
