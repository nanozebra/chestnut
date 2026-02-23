/**
 * Nexus Task Planner — Kanban + List + Sprint View
 * Full drag-drop, time tracking, AI sprint planning, dependency view
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { tasksAPI, aiAPI } from '../../services/api';

const COLUMNS = [
  { id: 'backlog',    label: 'Backlog',     color: '#73777F' },
  { id: 'in_progress',label: 'In Progress', color: '#1B6EF3' },
  { id: 'in_review',  label: 'In Review',   color: '#E6A817' },
  { id: 'blocked',    label: 'Blocked',     color: '#BA1A1A' },
  { id: 'done',       label: 'Done',        color: '#1B8C6E' },
];

const PRIORITY_COLORS = {
  critical: '#BA1A1A', high: '#E6A817', medium: '#1B6EF3', low: '#73777F', backlog: '#43474E',
};

export default function TaskPlanner({ c, projectId, teamMembers = [] }) {
  const [tasks,       setTasks]      = useState([]);
  const [view,        setView]       = useState('kanban'); // kanban | list | sprint
  const [filter,      setFilter]     = useState({ status: 'all', assignee: 'all', priority: 'all' });
  const [loading,     setLoading]    = useState(true);
  const [createModal, setCreateModal]= useState(null); // null | { status }
  const [selected,    setSelected]   = useState(null);
  const [timers,      setTimers]     = useState({}); // taskId → { running, elapsed }
  const [aiSuggestions,setAiSugg]   = useState([]);
  const [sprints,     setSprints]    = useState([]);
  const [activeSprint,setActiveSprint]=useState(null);
  const dragRef = useRef(null);

  useEffect(() => { loadTasks(); }, [projectId, filter]);

  const loadTasks = async () => {
    if (!projectId) return;
    setLoading(true);
    try {
      const params = { projectId };
      if (filter.status    !== 'all') params.status   = filter.status;
      if (filter.assignee  !== 'all') params.assignee = filter.assignee;
      if (filter.priority  !== 'all') params.priority = filter.priority;
      const { data } = await tasksAPI.list(params);
      setTasks(data.tasks || []);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const createTask = async (taskData) => {
    const { data } = await tasksAPI.create({ ...taskData, project_id: projectId });
    setTasks(prev => [data.task, ...prev]);
    setCreateModal(null);
  };

  const updateTask = async (id, updates) => {
    const { data } = await tasksAPI.update(id, updates);
    setTasks(prev => prev.map(t => t.id === id ? { ...t, ...data.task } : t));
    if (selected?.id === id) setSelected(prev => ({ ...prev, ...data.task }));
  };

  const deleteTask = async (id) => {
    await tasksAPI.delete(id);
    setTasks(prev => prev.filter(t => t.id !== id));
    if (selected?.id === id) setSelected(null);
  };

  const startTimer = async (taskId) => {
    await tasksAPI.startTimer(taskId);
    setTimers(prev => ({ ...prev, [taskId]: { running: true, startedAt: Date.now(), elapsed: 0 } }));
  };

  const stopTimer = async (taskId, note = '') => {
    await tasksAPI.stopTimer(taskId, note);
    setTimers(prev => { const n = { ...prev }; delete n[taskId]; return n; });
    loadTasks();
  };

  // ─── Drag & Drop ────────────────────────────────────────────────────
  const handleDragStart = (e, task) => {
    dragRef.current = task;
    e.dataTransfer.effectAllowed = 'move';
  };
  const handleDrop = async (e, targetStatus) => {
    e.preventDefault();
    const task = dragRef.current;
    if (!task || task.status === targetStatus) return;
    await updateTask(task.id, { status: targetStatus });
  };

  // ─── AI Planning ────────────────────────────────────────────────────
  const runAiPlanning = async () => {
    if (!activeSprint) return;
    try {
      const { data } = await tasksAPI.aiPlan(activeSprint.id);
      setAiSugg(data.suggestions || []);
    } catch (err) { console.error(err); }
  };

  const applyAiSuggestion = async (suggestion) => {
    await updateTask(suggestion.taskId, { assignee_id: suggestion.suggestedAssignee.id });
    setAiSugg(prev => prev.filter(s => s.taskId !== suggestion.taskId));
  };

  const tasksByStatus = (status) => tasks.filter(t => t.status === status);

  if (!projectId) return (
    <div style={{ padding: '40px', textAlign: 'center', color: c.onSurfaceVariant }}>
      Select a project to view tasks
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '16px' }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* View toggles */}
        <div style={{ display: 'flex', borderRadius: '10px', overflow: 'hidden', border: `1px solid ${c.outlineVariant}` }}>
          {[['kanban','⊞ Kanban'],['list','☰ List'],['sprint','🏃 Sprint']].map(([v, label]) => (
            <button key={v} onClick={() => setView(v)}
              style={{ padding: '8px 16px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 500,
                backgroundColor: view === v ? c.secondaryContainer : c.surfaceContainerLow,
                color: view === v ? c.onSecondaryContainer : c.onSurfaceVariant }}>
              {label}
            </button>
          ))}
        </div>

        {/* Filters */}
        {[
          { key: 'priority', options: ['all','critical','high','medium','low'] },
          { key: 'assignee', options: ['all', ...teamMembers.map(m => m.id)] },
        ].map(f => (
          <select key={f.key} value={filter[f.key]} onChange={e => setFilter(prev => ({ ...prev, [f.key]: e.target.value }))}
            style={{ padding: '8px 12px', borderRadius: '8px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '13px' }}>
            {f.options.map(o => (
              <option key={o} value={o}>{f.key === 'assignee' && o !== 'all' ? teamMembers.find(m => m.id === o)?.display_name || o : o.charAt(0).toUpperCase() + o.slice(1)}</option>
            ))}
          </select>
        ))}

        <div style={{ flex: 1 }} />

        {/* AI Plan button */}
        <button onClick={runAiPlanning}
          style={{ padding: '8px 16px', borderRadius: '20px', border: 'none', cursor: 'pointer', backgroundColor: c.tertiaryContainer, color: c.onTertiaryContainer, fontSize: '13px', fontWeight: 500, display: 'flex', alignItems: 'center', gap: '6px' }}>
          🤖 AI Plan Sprint
        </button>

        {/* Create Task */}
        <button onClick={() => setCreateModal({ status: 'backlog' })}
          style={{ padding: '8px 20px', borderRadius: '20px', border: 'none', cursor: 'pointer', backgroundColor: c.primary, color: c.onPrimary, fontSize: '13px', fontWeight: 500 }}>
          + New Task
        </button>
      </div>

      {/* AI Suggestions Banner */}
      {aiSuggestions.length > 0 && (
        <div style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: c.tertiaryContainer + '60', border: `1px solid ${c.outlineVariant}` }}>
          <div style={{ fontSize: '13px', fontWeight: 500, color: c.onSurface, marginBottom: '8px' }}>🤖 AI Sprint Planning Suggestions</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {aiSuggestions.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px' }}>
                <span style={{ flex: 1, color: c.onSurface }}><strong>{s.taskTitle}</strong> → {s.suggestedAssignee.display_name} ({s.suggestedAssignee.current_load.toFixed(1)}h load)</span>
                <button onClick={() => applyAiSuggestion(s)} style={{ padding: '4px 12px', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: c.primary, color: c.onPrimary, fontSize: '12px' }}>Apply</button>
                <button onClick={() => setAiSugg(prev => prev.filter((_, j) => j !== i))} style={{ padding: '4px 12px', borderRadius: '8px', border: `1px solid ${c.outlineVariant}`, cursor: 'pointer', backgroundColor: 'transparent', color: c.onSurfaceVariant, fontSize: '12px' }}>Skip</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Views */}
      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: c.onSurfaceVariant }}>Loading tasks…</div>
      ) : view === 'kanban' ? (
        <KanbanView columns={COLUMNS} tasksByStatus={tasksByStatus} c={c}
          onDragStart={handleDragStart} onDrop={handleDrop}
          onSelect={setSelected} onCreateIn={status => setCreateModal({ status })}
          timers={timers} onStartTimer={startTimer} onStopTimer={stopTimer}
          onUpdateTask={updateTask} />
      ) : view === 'list' ? (
        <ListView tasks={tasks} c={c} teamMembers={teamMembers}
          onSelect={setSelected} onUpdate={updateTask} onDelete={deleteTask}
          timers={timers} onStartTimer={startTimer} onStopTimer={stopTimer} />
      ) : (
        <SprintView c={c} projectId={projectId} tasks={tasks}
          sprints={sprints} setSprints={setSprints}
          activeSprint={activeSprint} setActiveSprint={setActiveSprint} />
      )}

      {/* Create Task Modal */}
      {createModal && (
        <TaskModal c={c} onSave={createTask} onClose={() => setCreateModal(null)}
          defaultStatus={createModal.status} teamMembers={teamMembers} />
      )}

      {/* Task Detail Sheet */}
      {selected && (
        <TaskDetailSheet c={c} task={selected} onClose={() => setSelected(null)}
          onUpdate={updateTask} onDelete={deleteTask} teamMembers={teamMembers}
          timers={timers} onStartTimer={startTimer} onStopTimer={stopTimer} />
      )}
    </div>
  );
}

// ─── Kanban View ─────────────────────────────────────────────────────
function KanbanView({ columns, tasksByStatus, c, onDragStart, onDrop, onSelect, onCreateIn, timers, onStartTimer, onStopTimer, onUpdateTask }) {
  return (
    <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', flex: 1, paddingBottom: '8px' }}>
      {columns.map(col => {
        const colTasks = tasksByStatus(col.id);
        return (
          <div key={col.id}
            style={{ minWidth: '280px', flex: '1 0 280px', display: 'flex', flexDirection: 'column', gap: '8px' }}
            onDragOver={e => e.preventDefault()}
            onDrop={e => onDrop(e, col.id)}>
            {/* Column Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 4px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: col.color }} />
              <span style={{ fontSize: '13px', fontWeight: 600, color: c.onSurface }}>{col.label}</span>
              <span style={{ fontSize: '12px', color: c.outline, marginLeft: 'auto', backgroundColor: c.surfaceContainerHigh, padding: '2px 8px', borderRadius: '10px' }}>{colTasks.length}</span>
            </div>
            {/* Task Cards */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto' }}>
              {colTasks.map(task => (
                <TaskCard key={task.id} task={task} c={c}
                  onDragStart={onDragStart} onSelect={onSelect}
                  timer={timers[task.id]}
                  onStartTimer={onStartTimer} onStopTimer={onStopTimer} />
              ))}
              <button onClick={() => onCreateIn(col.id)}
                style={{ padding: '8px', borderRadius: '10px', border: `1px dashed ${c.outlineVariant}`, backgroundColor: 'transparent', cursor: 'pointer', color: c.outline, fontSize: '13px' }}>
                + Add task
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function TaskCard({ task, c, onDragStart, onSelect, timer, onStartTimer, onStopTimer }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!timer?.running) { setElapsed(0); return; }
    const iv = setInterval(() => setElapsed(Math.floor((Date.now() - timer.startedAt) / 1000)), 1000);
    return () => clearInterval(iv);
  }, [timer]);

  const fmtTime = (s) => `${Math.floor(s/3600).toString().padStart(2,'0')}:${Math.floor((s%3600)/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

  return (
    <div draggable onDragStart={e => onDragStart(e, task)} onClick={() => onSelect(task)}
      style={{ padding: '12px', borderRadius: '12px', backgroundColor: c.surfaceContainerHigh, cursor: 'pointer', border: `1px solid ${c.outlineVariant}20`, transition: 'all 0.15s', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}
      onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-1px)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '6px', backgroundColor: PRIORITY_COLORS[task.priority] + '25', color: PRIORITY_COLORS[task.priority], fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {task.priority}
        </span>
        {task.type !== 'task' && (
          <span style={{ fontSize: '11px', color: c.outline, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{task.type}</span>
        )}
      </div>
      <div style={{ fontSize: '14px', fontWeight: 500, color: c.onSurface, marginBottom: '8px', lineHeight: 1.4 }}>{task.title}</div>
      {task.due_date && (
        <div style={{ fontSize: '11px', color: new Date(task.due_date) < new Date() ? '#BA1A1A' : c.outline, marginBottom: '6px' }}>
          📅 {new Date(task.due_date).toLocaleDateString()}
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'space-between' }}>
        {task.assignee_name && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: c.primaryContainer, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 600, color: c.onPrimaryContainer }}>
              {task.assignee_name?.[0] || '?'}
            </div>
            <span style={{ fontSize: '11px', color: c.outline }}>{task.assignee_name?.split(' ')[0]}</span>
          </div>
        )}
        {/* Timer */}
        <button onClick={e => { e.stopPropagation(); timer?.running ? onStopTimer(task.id) : onStartTimer(task.id); }}
          style={{ marginLeft: 'auto', padding: '3px 8px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '11px', backgroundColor: timer?.running ? '#BA1A1A20' : c.surfaceContainer, color: timer?.running ? '#BA1A1A' : c.outline }}>
          {timer?.running ? `⏹ ${fmtTime(elapsed)}` : '▶'}
        </button>
      </div>
      {(task.subtask_count > 0 || task.comment_count > 0) && (
        <div style={{ display: 'flex', gap: '8px', marginTop: '8px', paddingTop: '8px', borderTop: `1px solid ${c.outlineVariant}20` }}>
          {task.subtask_count > 0 && <span style={{ fontSize: '11px', color: c.outline }}>⊞ {task.subtask_count}</span>}
          {task.comment_count > 0 && <span style={{ fontSize: '11px', color: c.outline }}>💬 {task.comment_count}</span>}
          {task.estimate_hours && <span style={{ fontSize: '11px', color: c.outline, marginLeft: 'auto' }}>⏱ {task.estimate_hours}h</span>}
        </div>
      )}
    </div>
  );
}

// ─── List View ────────────────────────────────────────────────────────
function ListView({ tasks, c, teamMembers, onSelect, onUpdate, onDelete, timers, onStartTimer, onStopTimer }) {
  return (
    <div style={{ flex: 1, overflowY: 'auto', borderRadius: '12px', border: `1px solid ${c.outlineVariant}30` }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', backgroundColor: c.surfaceContainerLow }}>
        <thead>
          <tr style={{ backgroundColor: c.surfaceContainerHigh, position: 'sticky', top: 0 }}>
            {['Title','Priority','Status','Assignee','Due Date','Estimate','Actions'].map(h => (
              <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', fontWeight: 500, color: c.onSurfaceVariant, whiteSpace: 'nowrap' }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tasks.map(task => (
            <tr key={task.id} style={{ borderTop: `1px solid ${c.outlineVariant}20`, cursor: 'pointer', transition: 'background 0.1s' }}
              onMouseEnter={e => e.currentTarget.style.backgroundColor = c.surfaceContainerHigh}
              onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
              onClick={() => onSelect(task)}>
              <td style={{ padding: '12px 16px', maxWidth: '260px' }}>
                <div style={{ fontSize: '14px', fontWeight: 500, color: c.onSurface, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{task.title}</div>
                {task.type !== 'task' && <div style={{ fontSize: '11px', color: c.outline, textTransform: 'uppercase' }}>{task.type}</div>}
              </td>
              <td style={{ padding: '12px 16px' }}>
                <span style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '6px', backgroundColor: PRIORITY_COLORS[task.priority] + '20', color: PRIORITY_COLORS[task.priority], fontWeight: 600 }}>{task.priority}</span>
              </td>
              <td style={{ padding: '12px 16px' }}>
                <select value={task.status} onClick={e => e.stopPropagation()}
                  onChange={e => onUpdate(task.id, { status: e.target.value })}
                  style={{ fontSize: '12px', padding: '4px 8px', borderRadius: '6px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainer, color: c.onSurface, cursor: 'pointer' }}>
                  {COLUMNS.map(col => <option key={col.id} value={col.id}>{col.label}</option>)}
                </select>
              </td>
              <td style={{ padding: '12px 16px', fontSize: '13px', color: c.onSurfaceVariant }}>{task.assignee_name || '—'}</td>
              <td style={{ padding: '12px 16px', fontSize: '13px', color: task.due_date && new Date(task.due_date) < new Date() ? '#BA1A1A' : c.onSurfaceVariant }}>
                {task.due_date ? new Date(task.due_date).toLocaleDateString() : '—'}
              </td>
              <td style={{ padding: '12px 16px', fontSize: '13px', color: c.onSurfaceVariant }}>{task.estimate_hours ? `${task.estimate_hours}h` : '—'}</td>
              <td style={{ padding: '12px 16px' }}>
                <div style={{ display: 'flex', gap: '6px' }} onClick={e => e.stopPropagation()}>
                  <button onClick={() => timers[task.id]?.running ? onStopTimer(task.id) : onStartTimer(task.id)}
                    style={{ padding: '4px 8px', borderRadius: '6px', border: 'none', cursor: 'pointer', backgroundColor: timers[task.id]?.running ? '#BA1A1A20' : c.primaryContainer, color: timers[task.id]?.running ? '#BA1A1A' : c.primary, fontSize: '11px' }}>
                    {timers[task.id]?.running ? '⏹' : '▶'}
                  </button>
                  <button onClick={() => onDelete(task.id)}
                    style={{ padding: '4px 8px', borderRadius: '6px', border: 'none', cursor: 'pointer', backgroundColor: c.errorContainer, color: c.error, fontSize: '11px' }}>
                    🗑
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Sprint View ──────────────────────────────────────────────────────
function SprintView({ c, projectId, tasks, sprints, setSprints, activeSprint, setActiveSprint }) {
  useEffect(() => { loadSprints(); }, [projectId]);

  const loadSprints = async () => {
    try {
      const { data } = await tasksAPI.getSprints(projectId);
      setSprints(data.sprints || []);
      setActiveSprint(data.sprints?.find(s => s.status === 'active') || null);
    } catch {}
  };

  const createSprint = async () => {
    const name  = prompt('Sprint name?');
    if (!name) return;
    const start = prompt('Start date (YYYY-MM-DD)?') || new Date().toISOString().split('T')[0];
    const end   = prompt('End date (YYYY-MM-DD)?') || '';
    try {
      const { data } = await tasksAPI.createSprint({ project_id: projectId, name, start_date: start, end_date: end });
      setSprints(prev => [...prev, data.sprint]);
    } catch {}
  };

  const unfinished = tasks.filter(t => t.status !== 'done' && t.status !== 'archived');
  const done       = tasks.filter(t => t.status === 'done');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Sprint Selector */}
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <select value={activeSprint?.id || ''} onChange={e => setActiveSprint(sprints.find(s => s.id === e.target.value) || null)}
          style={{ padding: '8px 14px', borderRadius: '8px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '13px' }}>
          <option value=''>No Sprint Selected</option>
          {sprints.map(s => <option key={s.id} value={s.id}>{s.name} ({s.status})</option>)}
        </select>
        <button onClick={createSprint}
          style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: c.primaryContainer, color: c.onPrimaryContainer, fontSize: '13px' }}>
          + New Sprint
        </button>
      </div>

      {/* Sprint Stats */}
      {activeSprint && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
          {[
            { label: 'Total Tasks', value: tasks.length, color: c.primary },
            { label: 'Completed', value: done.length, color: '#1B8C6E' },
            { label: 'Remaining', value: unfinished.length, color: '#E6A817' },
            { label: 'Velocity', value: `${activeSprint.velocity || 0} pts`, color: '#6B5778' },
          ].map((stat, i) => (
            <div key={i} style={{ padding: '16px', borderRadius: '12px', backgroundColor: c.surfaceContainerHigh, textAlign: 'center' }}>
              <div style={{ fontSize: '28px', fontWeight: 300, color: stat.color }}>{stat.value}</div>
              <div style={{ fontSize: '12px', color: c.onSurfaceVariant, marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Burndown Chart (simplified bar) */}
      {activeSprint && tasks.length > 0 && (
        <div style={{ padding: '16px', borderRadius: '12px', backgroundColor: c.surfaceContainerHigh }}>
          <div style={{ fontSize: '14px', fontWeight: 500, color: c.onSurface, marginBottom: '12px' }}>Sprint Progress</div>
          <div style={{ height: '8px', borderRadius: '4px', backgroundColor: c.outlineVariant + '40', overflow: 'hidden' }}>
            <div style={{ width: `${tasks.length > 0 ? (done.length / tasks.length) * 100 : 0}%`, height: '100%', backgroundColor: '#1B8C6E', borderRadius: '4px', transition: 'width 0.6s cubic-bezier(0.2,0,0,1)' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px', fontSize: '12px', color: c.outline }}>
            <span>{done.length} done</span>
            <span>{unfinished.length} remaining</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Task Create/Edit Modal ───────────────────────────────────────────
function TaskModal({ c, onSave, onClose, defaultStatus = 'backlog', task, teamMembers }) {
  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    type: task?.type || 'task',
    status: task?.status || defaultStatus,
    priority: task?.priority || 'medium',
    assignee_id: task?.assignee_id || '',
    due_date: task?.due_date ? task.due_date.split('T')[0] : '',
    estimate_hours: task?.estimate_hours || '',
    tags: task?.tags?.join(', ') || '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSave({ ...form, tags: form.tags ? form.tags.split(',').map(t => t.trim()) : [], estimate_hours: form.estimate_hours ? parseFloat(form.estimate_hours) : null });
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      onClick={onClose}>
      <div style={{ width: '560px', borderRadius: '20px', backgroundColor: c.surfaceContainer, padding: '28px', boxShadow: '0 24px 64px rgba(0,0,0,0.3)' }}
        onClick={e => e.stopPropagation()}>
        <h2 style={{ fontSize: '20px', fontWeight: 500, color: c.onSurface, marginBottom: '20px' }}>{task ? 'Edit Task' : 'New Task'}</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} placeholder="Task title *" required
            style={{ padding: '12px 14px', borderRadius: '10px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '15px', outline: 'none' }} />
          <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Description" rows={3}
            style={{ padding: '12px 14px', borderRadius: '10px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '14px', resize: 'none', outline: 'none', fontFamily: 'inherit' }} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            {[
              { key: 'type',     label: 'Type',     opts: ['epic','story','task','subtask','bug'] },
              { key: 'priority', label: 'Priority', opts: ['critical','high','medium','low','backlog'] },
              { key: 'status',   label: 'Status',   opts: COLUMNS.map(c => c.id) },
            ].map(f => (
              <select key={f.key} value={form[f.key]} onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                style={{ padding: '10px 12px', borderRadius: '10px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '13px' }}>
                {f.opts.map(o => <option key={o} value={o}>{o.charAt(0).toUpperCase() + o.slice(1).replace('_', ' ')}</option>)}
              </select>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px' }}>
            <select value={form.assignee_id} onChange={e => setForm(p => ({ ...p, assignee_id: e.target.value }))}
              style={{ padding: '10px 12px', borderRadius: '10px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '13px' }}>
              <option value=''>Unassigned</option>
              {teamMembers.map(m => <option key={m.id} value={m.id}>{m.display_name}</option>)}
            </select>
            <input type="date" value={form.due_date} onChange={e => setForm(p => ({ ...p, due_date: e.target.value }))}
              style={{ padding: '10px 12px', borderRadius: '10px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '13px' }} />
            <input type="number" value={form.estimate_hours} onChange={e => setForm(p => ({ ...p, estimate_hours: e.target.value }))} placeholder="Hours estimate"
              style={{ padding: '10px 12px', borderRadius: '10px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '13px' }} />
          </div>
          <input value={form.tags} onChange={e => setForm(p => ({ ...p, tags: e.target.value }))} placeholder="Tags (comma-separated)"
            style={{ padding: '10px 14px', borderRadius: '10px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '13px', outline: 'none' }} />
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '4px' }}>
            <button type="button" onClick={onClose} style={{ padding: '10px 20px', borderRadius: '20px', border: `1px solid ${c.outlineVariant}`, backgroundColor: 'transparent', cursor: 'pointer', fontSize: '14px', color: c.onSurface }}>Cancel</button>
            <button type="submit" style={{ padding: '10px 24px', borderRadius: '20px', border: 'none', backgroundColor: c.primary, color: c.onPrimary, cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}>
              {task ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Task Detail Sheet ────────────────────────────────────────────────
function TaskDetailSheet({ c, task, onClose, onUpdate, onDelete, teamMembers, timers, onStartTimer, onStopTimer }) {
  const [comment, setComment] = useState('');
  const [editing, setEditing] = useState(false);

  const addComment = async () => {
    if (!comment.trim()) return;
    await tasksAPI.addComment(task.id, comment);
    setComment('');
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 900 }} onClick={onClose}>
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '480px', backgroundColor: c.surfaceContainer, padding: '24px', overflowY: 'auto', boxShadow: '-8px 0 32px rgba(0,0,0,0.2)' }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
          <span style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '6px', backgroundColor: PRIORITY_COLORS[task.priority] + '20', color: PRIORITY_COLORS[task.priority], fontWeight: 600, textTransform: 'uppercase' }}>{task.type} · {task.priority}</span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => onDelete(task.id)} style={{ padding: '6px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: c.errorContainer, color: c.error, fontSize: '12px' }}>Delete</button>
            <button onClick={onClose} style={{ padding: '6px', borderRadius: '50%', border: 'none', cursor: 'pointer', backgroundColor: c.surfaceContainerHigh, color: c.onSurfaceVariant, fontSize: '16px' }}>✕</button>
          </div>
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: 500, color: c.onSurface, marginBottom: '16px', lineHeight: 1.3 }}>{task.title}</h2>

        {/* Quick status change */}
        <div style={{ display: 'flex', gap: '6px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {COLUMNS.map(col => (
            <button key={col.id} onClick={() => onUpdate(task.id, { status: col.id })}
              style={{ padding: '5px 12px', borderRadius: '16px', border: 'none', cursor: 'pointer', fontSize: '12px', fontWeight: 500, backgroundColor: task.status === col.id ? col.color : col.color + '20', color: task.status === col.id ? '#fff' : col.color }}>
              {col.label}
            </button>
          ))}
        </div>

        {/* Timer */}
        <div style={{ padding: '12px', borderRadius: '10px', backgroundColor: c.surfaceContainerHigh, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '13px', color: c.onSurfaceVariant, flex: 1 }}>⏱ Time Tracking</span>
          {task.estimate_hours && <span style={{ fontSize: '12px', color: c.outline }}>Est: {task.estimate_hours}h</span>}
          {task.tracked_hours > 0 && <span style={{ fontSize: '12px', color: c.outline }}>Tracked: {task.tracked_hours?.toFixed(1)}h</span>}
          <button onClick={() => timers[task.id]?.running ? onStopTimer(task.id) : onStartTimer(task.id)}
            style={{ padding: '6px 14px', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: timers[task.id]?.running ? '#BA1A1A' : c.primary, color: '#fff', fontSize: '12px', fontWeight: 500 }}>
            {timers[task.id]?.running ? '⏹ Stop' : '▶ Start'}
          </button>
        </div>

        {/* Description */}
        {task.description && (
          <div style={{ fontSize: '14px', color: c.onSurfaceVariant, lineHeight: 1.6, marginBottom: '16px', padding: '12px', borderRadius: '10px', backgroundColor: c.surfaceContainerLow }}>{task.description}</div>
        )}

        {/* Metadata */}
        {[
          { label: 'Assignee',  value: task.assignee_name || 'Unassigned' },
          { label: 'Reporter',  value: task.reporter_name || '—' },
          { label: 'Project',   value: task.project_name || '—' },
          { label: 'Due Date',  value: task.due_date ? new Date(task.due_date).toLocaleDateString() : '—' },
          { label: 'Created',   value: new Date(task.created_at).toLocaleDateString() },
        ].map((f, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: `1px solid ${c.outlineVariant}20`, fontSize: '13px' }}>
            <span style={{ color: c.onSurfaceVariant }}>{f.label}</span>
            <span style={{ color: c.onSurface, fontWeight: 500 }}>{f.value}</span>
          </div>
        ))}

        {/* Tags */}
        {task.tags?.length > 0 && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '12px' }}>
            {task.tags.map(tag => (
              <span key={tag} style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '10px', backgroundColor: c.secondaryContainer, color: c.onSecondaryContainer }}>{tag}</span>
            ))}
          </div>
        )}

        {/* External refs */}
        {task.external_refs && Object.keys(task.external_refs).length > 0 && (
          <div style={{ marginTop: '12px', padding: '10px', borderRadius: '8px', backgroundColor: c.surfaceContainerLow }}>
            <div style={{ fontSize: '12px', color: c.onSurfaceVariant, marginBottom: '6px' }}>External References</div>
            {Object.entries(task.external_refs).map(([platform, ref]) => (
              <div key={platform} style={{ fontSize: '12px', color: c.primary }}>🔗 {platform.toUpperCase()}: {ref}</div>
            ))}
          </div>
        )}

        {/* Comments */}
        <div style={{ marginTop: '20px' }}>
          <div style={{ fontSize: '14px', fontWeight: 500, color: c.onSurface, marginBottom: '12px' }}>Comments ({task.comment_count || 0})</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Add a comment…"
              onKeyDown={e => { if (e.key === 'Enter') addComment(); }}
              style={{ flex: 1, padding: '10px 14px', borderRadius: '10px', border: `1px solid ${c.outlineVariant}`, backgroundColor: c.surfaceContainerLow, color: c.onSurface, fontSize: '13px', outline: 'none' }} />
            <button onClick={addComment} style={{ padding: '10px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer', backgroundColor: c.primary, color: c.onPrimary, fontSize: '13px' }}>Post</button>
          </div>
        </div>
      </div>
    </div>
  );
}
