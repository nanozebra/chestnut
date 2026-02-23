export declare enum TaskType {
    EPIC = "epic",
    STORY = "story",
    TASK = "task",
    SUBTASK = "subtask"
}
export declare enum TaskPriority {
    CRITICAL = "critical",
    HIGH = "high",
    MEDIUM = "medium",
    LOW = "low",
    BACKLOG = "backlog"
}
export declare enum TaskStatus {
    BACKLOG = "backlog",
    IN_PROGRESS = "in_progress",
    IN_REVIEW = "in_review",
    DONE = "done",
    ARCHIVED = "archived"
}
export interface TaskRecord {
    id: string;
    title: string;
    description: string;
    projectId: string;
    assignee: string;
    dueDate: string | null;
    type: TaskType;
    status: TaskStatus;
    priority: TaskPriority;
    estimateHours: number | null;
    spentHours: number;
    parentTaskId: string | null;
    blockedBy: string[];
    tags: string[];
    createdAt: string;
    updatedAt: string;
    archivedAt: string | null;
}
