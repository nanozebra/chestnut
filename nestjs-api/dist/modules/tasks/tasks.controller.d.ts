import { TasksService } from './tasks.service';
import { CreateTaskDto } from './tasks.dto';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    list(projectId?: string): Promise<{
        tasks: {
            id: string;
            title: string;
            createdAt: Date;
            updatedAt: Date;
            projectId: string;
            status: string;
            priority: string;
        }[];
    }>;
    create(dto: CreateTaskDto): Promise<{
        task: {
            id: string;
            title: string;
            createdAt: Date;
            updatedAt: Date;
            projectId: string;
            status: string;
            priority: string;
        };
    }>;
}
