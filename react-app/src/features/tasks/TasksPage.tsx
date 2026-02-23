import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export function TasksPage() {
  const [tasks, setTasks] = useState<Array<{ id: string; title: string; status: string }>>([]);

  useEffect(() => {
    api.tasks().then((data) => setTasks(data.tasks)).catch(() => setTasks([]));
  }, []);

  return (
    <div>
      <h1>Tasks & Time Planning</h1>
      <div className="grid">
        {tasks.map((task) => (
          <div key={task.id} className="card">
            <strong>{task.title}</strong>
            <div>Status: {task.status}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
