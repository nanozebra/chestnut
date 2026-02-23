import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    return this.prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async create(name: string, status = 'active') {
    return this.prisma.project.create({
      data: {
        name,
        status,
      },
    });
  }
}
