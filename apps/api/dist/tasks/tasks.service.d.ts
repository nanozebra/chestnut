import { DataStoreService } from '../common/data-store.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from './tasks.types';
export declare class TasksService {
    private readonly store;
    constructor(store: DataStoreService);
    list(params: {
        projectId?: string;
        assignee?: string;
        status?: TaskStatus;
    }): import("./tasks.types").TaskRecord[];
    getById(id: string): import("./tasks.types").TaskRecord;
    create(dto: CreateTaskDto): import("./tasks.types").TaskRecord;
    update(id: string, dto: UpdateTaskDto): import("./tasks.types").TaskRecord;
    archive(id: string): import("./tasks.types").TaskRecord;
    remove(id: string): {
        deleted: boolean;
    };
    getPlanningInsights(): {
        overdue: number;
        blocked: number;
        unassigned: number;
        generatedAt: string;
    };
}
