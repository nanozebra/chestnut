import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksService } from './tasks.service';
import { TaskStatus } from './tasks.types';
export declare class TasksController {
    private readonly tasks;
    constructor(tasks: TasksService);
    list(projectId?: string, assignee?: string, status?: TaskStatus): import("./tasks.types").TaskRecord[];
    insights(): {
        overdue: number;
        blocked: number;
        unassigned: number;
        generatedAt: string;
    };
    getById(id: string): import("./tasks.types").TaskRecord;
    create(dto: CreateTaskDto): import("./tasks.types").TaskRecord;
    update(id: string, dto: UpdateTaskDto): import("./tasks.types").TaskRecord;
    archive(id: string): import("./tasks.types").TaskRecord;
    remove(id: string): {
        deleted: boolean;
    };
}
