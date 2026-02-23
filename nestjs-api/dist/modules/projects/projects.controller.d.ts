import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './projects.dto';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    list(): Promise<{
        projects: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            status: string;
            priority: string;
        }[];
    }>;
    create(dto: CreateProjectDto): Promise<{
        project: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            status: string;
            priority: string;
        };
    }>;
}
