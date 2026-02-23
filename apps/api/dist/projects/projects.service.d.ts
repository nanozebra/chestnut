import { DataStoreService } from '../common/data-store.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectStatus } from './projects.types';
export declare class ProjectsService {
    private readonly store;
    constructor(store: DataStoreService);
    list(status?: ProjectStatus): import("./projects.types").ProjectRecord[];
    getById(id: string): import("./projects.types").ProjectRecord;
    create(dto: CreateProjectDto): import("./projects.types").ProjectRecord;
    update(id: string, dto: UpdateProjectDto): import("./projects.types").ProjectRecord;
}
