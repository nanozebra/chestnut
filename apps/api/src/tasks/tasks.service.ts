import { Injectable, NotFoundException } from '@nestjs/common';
import { DataStoreService } from '../common/data-store.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from './tasks.types';

@Injectable()
export class TasksService {
  constructor(private readonly store: DataStoreService) {}

  list(params: { projectId?: string; assignee?: string; status?: TaskStatus }) {
    return this.store.listTasks(params);
  }

  getById(id: string) {
    const task = this.store.getTask(id);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  create(dto: CreateTaskDto) {
    return this.store.createTask(dto);
  }

  update(id: string, dto: UpdateTaskDto) {
    const task = this.store.updateTask(id, dto);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  archive(id: string) {
    const task = this.store.archiveTask(id);
    if (!task) {
      throw new NotFoundException('Task not found');
    }
    return task;
  }

  remove(id: string) {
    const removed = this.store.deleteTask(id);
    if (!removed) {
      throw new NotFoundException('Task not found');
    }
    return { deleted: true };
  }

  getPlanningInsights() {
    const tasks = this.store.listTasks({});
    const overdue = tasks.filter((task) => task.dueDate && new Date(task.dueDate).getTime() < Date.now() && task.status !== TaskStatus.DONE).length;
    const blocked = tasks.filter((task) => task.blockedBy.length > 0).length;
    const unassigned = tasks.filter((task) => !task.assignee).length;

    return {
      overdue,
      blocked,
      unassigned,
      generatedAt: new Date().toISOString(),
    };
  }
}
