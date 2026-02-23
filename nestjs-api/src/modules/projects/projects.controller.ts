import { Body, Controller, Get, Post } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './projects.dto';

@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  async list() {
    return { projects: await this.projectsService.list() };
  }

  @Post()
  async create(@Body() dto: CreateProjectDto) {
    return { project: await this.projectsService.create(dto.name, dto.status) };
  }
}
