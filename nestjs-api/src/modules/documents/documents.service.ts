import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const docs = await this.prisma.document.findMany({ orderBy: { createdAt: 'desc' } });

    if (docs.length > 0) {
      return docs;
    }

    return [
      await this.prisma.document.create({
        data: { title: 'Architecture Overview', type: 'doc' },
      }),
    ];
  }
}
