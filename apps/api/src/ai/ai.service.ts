import { Injectable } from '@nestjs/common';
import { DataStoreService } from '../common/data-store.service';
import { TaskStatus } from '../tasks/tasks.types';

@Injectable()
export class AiService {
  constructor(private readonly store: DataStoreService) {}

  summarizeWorkspace(projectId?: string) {
    const tasks = this.store.listTasks({ projectId });
    const projects = projectId ? [this.store.getProject(projectId)].filter(Boolean) : this.store.listProjects();

    const overdue = tasks.filter((task) => task.dueDate && new Date(task.dueDate).getTime() < Date.now() && task.status !== TaskStatus.DONE);
    const blocked = tasks.filter((task) => task.blockedBy.length > 0);

    return {
      projects,
      stats: {
        totalTasks: tasks.length,
        overdueTasks: overdue.length,
        blockedTasks: blocked.length,
      },
      suggestions: [
        overdue.length > 0 ? `Resolve ${overdue.length} overdue task(s) before adding sprint scope.` : 'No overdue tasks detected.',
        blocked.length > 0 ? `Unblock ${blocked.length} task(s) by resolving dependency owners.` : 'Dependency flow is clear.',
      ],
    };
  }

  interpretCommand(prompt: string) {
    const normalized = prompt.toLowerCase();

    if (normalized.includes('create task')) {
      return {
        intent: 'create_task',
        confidence: 0.82,
        parsed: {
          title: this.extractAfter(prompt, 'for') ?? 'Untitled task',
          dueHint: this.extractAfter(prompt, 'by') ?? null,
        },
      };
    }

    if (normalized.includes('open project')) {
      return {
        intent: 'open_project',
        confidence: 0.76,
        parsed: {
          query: this.extractAfter(prompt, 'project') ?? prompt,
        },
      };
    }

    return {
      intent: 'unknown',
      confidence: 0.2,
      parsed: {},
    };
  }

  private extractAfter(source: string, marker: string): string | null {
    const index = source.toLowerCase().indexOf(marker.toLowerCase());
    if (index < 0) {
      return null;
    }
    return source.slice(index + marker.length).trim() || null;
  }
}
