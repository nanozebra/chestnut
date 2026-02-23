import { Injectable, NotFoundException } from '@nestjs/common';
import { DataStoreService } from '../common/data-store.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectStatus } from './projects.types';

@Injectable()
export class ProjectsService {
  constructor(private readonly store: DataStoreService) {}

  list(status?: ProjectStatus) {
    return this.store.listProjects(status);
  }

  getById(id: string) {
    const project = this.store.getProject(id);
    if (!project) {
      throw new NotFoundException('Project not found');
    }
    return project;
  }

  create(dto: CreateProjectDto) {
    return this.store.createProject(dto);
  }

  update(id: string, dto: UpdateProjectDto) {
    const updated = this.store.updateProject(id, dto);
    if (!updated) {
      throw new NotFoundException('Project not found');
    }
    return updated;
  }
}
