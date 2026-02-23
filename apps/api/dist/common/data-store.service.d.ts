import { IntegrationProvider, IntegrationRecord } from '../integrations/integrations.types';
import { CreateProjectDto } from '../projects/dto/create-project.dto';
import { ProjectRecord, ProjectStatus } from '../projects/projects.types';
import { CreateTaskDto } from '../tasks/dto/create-task.dto';
import { TaskRecord, TaskStatus } from '../tasks/tasks.types';
export declare class DataStoreService {
    private readonly projects;
    private readonly tasks;
    private readonly integrations;
    constructor();
    listProjects(status?: ProjectStatus): ProjectRecord[];
    getProject(id: string): ProjectRecord | undefined;
    createProject(dto: CreateProjectDto): ProjectRecord;
    updateProject(id: string, patch: Partial<ProjectRecord>): ProjectRecord | undefined;
    listTasks(params: {
        projectId?: string;
        assignee?: string;
        status?: TaskStatus;
    }): TaskRecord[];
    getTask(id: string): TaskRecord | undefined;
    createTask(dto: CreateTaskDto): TaskRecord;
    updateTask(id: string, patch: Partial<TaskRecord>): TaskRecord | undefined;
    archiveTask(id: string): TaskRecord | undefined;
    deleteTask(id: string): boolean;
    listIntegrations(): IntegrationRecord[];
    connectIntegration(provider: IntegrationProvider): IntegrationRecord;
    disconnectIntegration(provider: IntegrationProvider): IntegrationRecord | undefined;
    private scopeForProvider;
    private daysFromNow;
}
