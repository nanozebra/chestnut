import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectsService } from './projects.service';
import { ProjectStatus } from './projects.types';
export declare class ProjectsController {
    private readonly projects;
    constructor(projects: ProjectsService);
    list(status?: ProjectStatus): import("./projects.types").ProjectRecord[];
    getById(id: string): import("./projects.types").ProjectRecord;
    create(dto: CreateProjectDto): import("./projects.types").ProjectRecord;
    update(id: string, dto: UpdateProjectDto): import("./projects.types").ProjectRecord;
}
