import { TaskPriority, TaskStatus, TaskType } from '../tasks.types';
export declare class UpdateTaskDto {
    title?: string;
    description?: string;
    assignee?: string;
    dueDate?: string;
    type?: TaskType;
    status?: TaskStatus;
    priority?: TaskPriority;
    estimateHours?: number;
    spentHours?: number;
    parentTaskId?: string;
    blockedBy?: string[];
    tags?: string[];
}
