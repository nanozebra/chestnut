export type ProjectStatus = 'active' | 'syncing' | 'offline';
export type ProjectPriority = 'critical' | 'high' | 'medium' | 'low';
export type StorageType = 'cloud' | 'local' | 'gateway';
export type TaskPriority = 'critical' | 'high' | 'medium' | 'low' | 'backlog';
export type TaskStatus = 'backlog' | 'in_progress' | 'in_review' | 'done' | 'archived';
export type TaskType = 'epic' | 'story' | 'task' | 'subtask';
export type IntegrationStatus = 'connected' | 'disconnected';
export interface Project {
    id: string;
    name: string;
    description: string;
    status: ProjectStatus;
    priority: ProjectPriority;
    storageType: StorageType;
    progress: number;
    teamCount: number;
    createdAt: string;
    updatedAt: string;
}
export interface Task {
    id: string;
    projectId: string;
    title: string;
    description: string;
    type: TaskType;
    status: TaskStatus;
    priority: TaskPriority;
    assignee: string;
    dueDate: string | null;
    estimateHours: number | null;
    spentHours: number;
    parentTaskId: string | null;
    blockedBy: string[];
    tags: string[];
    createdAt: string;
    updatedAt: string;
    archivedAt: string | null;
}
export interface Integration {
    id: string;
    provider: string;
    status: IntegrationStatus;
    scope: string[];
    updatedAt: string;
}
