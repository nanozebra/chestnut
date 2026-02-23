import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { IntegrationProvider, IntegrationRecord, IntegrationStatus } from '../integrations/integrations.types';
import { CreateProjectDto } from '../projects/dto/create-project.dto';
import { ProjectPriority, ProjectRecord, ProjectStatus } from '../projects/projects.types';
import { CreateTaskDto } from '../tasks/dto/create-task.dto';
import { TaskPriority, TaskRecord, TaskStatus, TaskType } from '../tasks/tasks.types';

@Injectable()
export class DataStoreService {
  private readonly projects = new Map<string, ProjectRecord>();
  private readonly tasks = new Map<string, TaskRecord>();
  private readonly integrations = new Map<string, IntegrationRecord>();

  constructor() {
    const website = this.createProject({
      name: 'Gateway Onboarding',
      description: 'Launch a guided setup for full-install users.',
      priority: ProjectPriority.HIGH,
      storageType: 'gateway',
      status: ProjectStatus.ACTIVE,
    });

    this.createTask({
      title: 'Draft setup wizard information architecture',
      projectId: website.id,
      assignee: 'Andriy',
      dueDate: this.daysFromNow(2),
      priority: TaskPriority.HIGH,
      type: TaskType.STORY,
      estimateHours: 6,
      status: TaskStatus.IN_PROGRESS,
      tags: ['wizard', 'ux'],
    });

    this.createTask({
      title: 'Map platform connectors to canonical schema',
      projectId: website.id,
      assignee: 'Alex',
      dueDate: this.daysFromNow(4),
      priority: TaskPriority.CRITICAL,
      type: TaskType.EPIC,
      estimateHours: 12,
      status: TaskStatus.BACKLOG,
      tags: ['integration', 'taxonomy'],
    });

    this.connectIntegration(IntegrationProvider.JIRA);
  }

  listProjects(status?: ProjectStatus): ProjectRecord[] {
    const list = Array.from(this.projects.values());
    if (!status) {
      return list;
    }
    return list.filter((project) => project.status === status);
  }

  getProject(id: string): ProjectRecord | undefined {
    return this.projects.get(id);
  }

  createProject(dto: CreateProjectDto): ProjectRecord {
    const now = new Date().toISOString();
    const project: ProjectRecord = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      priority: dto.priority,
      status: dto.status,
      storageType: dto.storageType,
      teamCount: dto.teamCount ?? 1,
      progress: dto.progress ?? 0,
      createdAt: now,
      updatedAt: now,
    };

    this.projects.set(project.id, project);
    return project;
  }

  updateProject(id: string, patch: Partial<ProjectRecord>): ProjectRecord | undefined {
    const existing = this.projects.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: ProjectRecord = {
      ...existing,
      ...patch,
      id,
      updatedAt: new Date().toISOString(),
    };

    this.projects.set(id, updated);
    return updated;
  }

  listTasks(params: { projectId?: string; assignee?: string; status?: TaskStatus }): TaskRecord[] {
    return Array.from(this.tasks.values()).filter((task) => {
      if (params.projectId && task.projectId !== params.projectId) {
        return false;
      }
      if (params.assignee && task.assignee !== params.assignee) {
        return false;
      }
      if (params.status && task.status !== params.status) {
        return false;
      }
      return true;
    });
  }

  getTask(id: string): TaskRecord | undefined {
    return this.tasks.get(id);
  }

  createTask(dto: CreateTaskDto): TaskRecord {
    const now = new Date().toISOString();
    const task: TaskRecord = {
      id: randomUUID(),
      title: dto.title,
      description: dto.description ?? '',
      projectId: dto.projectId,
      assignee: dto.assignee ?? '',
      dueDate: dto.dueDate ?? null,
      type: dto.type,
      status: dto.status,
      priority: dto.priority,
      estimateHours: dto.estimateHours ?? null,
      spentHours: 0,
      parentTaskId: dto.parentTaskId ?? null,
      blockedBy: dto.blockedBy ?? [],
      tags: dto.tags ?? [],
      createdAt: now,
      updatedAt: now,
      archivedAt: null,
    };

    this.tasks.set(task.id, task);
    return task;
  }

  updateTask(id: string, patch: Partial<TaskRecord>): TaskRecord | undefined {
    const existing = this.tasks.get(id);
    if (!existing) {
      return undefined;
    }

    const updated: TaskRecord = {
      ...existing,
      ...patch,
      id,
      updatedAt: new Date().toISOString(),
    };

    this.tasks.set(id, updated);
    return updated;
  }

  archiveTask(id: string): TaskRecord | undefined {
    const existing = this.tasks.get(id);
    if (!existing) {
      return undefined;
    }
    const archived = {
      ...existing,
      status: TaskStatus.ARCHIVED,
      archivedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.tasks.set(id, archived);
    return archived;
  }

  deleteTask(id: string): boolean {
    return this.tasks.delete(id);
  }

  listIntegrations(): IntegrationRecord[] {
    return Array.from(this.integrations.values());
  }

  connectIntegration(provider: IntegrationProvider): IntegrationRecord {
    const key = provider;
    const existing = this.integrations.get(key);
    if (existing) {
      const restored: IntegrationRecord = {
        ...existing,
        status: IntegrationStatus.CONNECTED,
        updatedAt: new Date().toISOString(),
      };
      this.integrations.set(key, restored);
      return restored;
    }

    const record: IntegrationRecord = {
      id: randomUUID(),
      provider,
      status: IntegrationStatus.CONNECTED,
      scope: this.scopeForProvider(provider),
      updatedAt: new Date().toISOString(),
    };

    this.integrations.set(key, record);
    return record;
  }

  disconnectIntegration(provider: IntegrationProvider): IntegrationRecord | undefined {
    const existing = this.integrations.get(provider);
    if (!existing) {
      return undefined;
    }

    const updated: IntegrationRecord = {
      ...existing,
      status: IntegrationStatus.DISCONNECTED,
      updatedAt: new Date().toISOString(),
    };

    this.integrations.set(provider, updated);
    return updated;
  }

  private scopeForProvider(provider: IntegrationProvider): string[] {
    switch (provider) {
      case IntegrationProvider.JIRA:
      case IntegrationProvider.ASANA:
      case IntegrationProvider.TRELLO:
      case IntegrationProvider.LINEAR:
        return ['tasks', 'projects'];
      case IntegrationProvider.GOOGLE_CALENDAR:
      case IntegrationProvider.OUTLOOK:
        return ['calendar', 'meetings'];
      default:
        return ['tasks'];
    }
  }

  private daysFromNow(days: number): string {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString();
  }
}
