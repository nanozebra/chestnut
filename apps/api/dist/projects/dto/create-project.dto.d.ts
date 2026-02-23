import { ProjectPriority, ProjectStatus } from '../projects.types';
export declare class CreateProjectDto {
    name: string;
    description: string;
    priority: ProjectPriority;
    status: ProjectStatus;
    storageType: 'cloud' | 'local' | 'gateway';
    progress?: number;
    teamCount?: number;
}
