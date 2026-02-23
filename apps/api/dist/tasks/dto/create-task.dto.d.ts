import { TaskPriority, TaskStatus, TaskType } from '../tasks.types';
export declare class CreateTaskDto {
    title: string;
    projectId: string;
    description?: string;
    assignee?: string;
    dueDate?: string;
    type: TaskType;
    status: TaskStatus;
    priority: TaskPriority;
    estimateHours?: number;
    parentTaskId?: string;
    blockedBy?: string[];
    tags?: string[];
}
