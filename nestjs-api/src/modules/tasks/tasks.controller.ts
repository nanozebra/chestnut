import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './tasks.dto';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async list(@Query('projectId') projectId?: string) {
    return { tasks: await this.tasksService.list(projectId) };
  }

  @Post()
  async create(@Body() dto: CreateTaskDto) {
    return {
      task: await this.tasksService.create({
        projectId: dto.projectId,
        title: dto.title,
        status: dto.status ?? 'backlog',
        priority: dto.priority ?? 'medium',
      }),
    };
  }
}
