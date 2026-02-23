import { Body, Controller, Delete, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TasksService } from './tasks.service';
import { TaskStatus } from './tasks.types';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasks: TasksService) {}

  @Get()
  list(
    @Query('projectId') projectId?: string,
    @Query('assignee') assignee?: string,
    @Query('status') status?: TaskStatus,
  ) {
    return this.tasks.list({ projectId, assignee, status });
  }

  @Get('insights/planning')
  insights() {
    return this.tasks.getPlanningInsights();
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.tasks.getById(id);
  }

  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.tasks.create(dto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateTaskDto) {
    return this.tasks.update(id, dto);
  }

  @Patch(':id/archive')
  archive(@Param('id') id: string) {
    return this.tasks.archive(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.tasks.remove(id);
  }
}
