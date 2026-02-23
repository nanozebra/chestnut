import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export function ProjectsPage() {
  const [projects, setProjects] = useState<Array<{ id: string; name: string; status: string }>>([]);

  useEffect(() => {
    api.projects().then((data) => setProjects(data.projects)).catch(() => setProjects([]));
  }, []);

  return (
    <div>
      <h1>Projects</h1>
      <div className="grid">
        {projects.map((project) => (
          <div key={project.id} className="card">
            <strong>{project.name}</strong>
            <div>Status: {project.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
