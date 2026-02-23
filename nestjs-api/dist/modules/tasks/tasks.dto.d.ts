export declare class CreateTaskDto {
    projectId: string;
    title: string;
    status?: 'backlog' | 'in_progress' | 'in_review' | 'blocked' | 'done' | 'archived';
    priority?: 'critical' | 'high' | 'medium' | 'low' | 'backlog';
}
