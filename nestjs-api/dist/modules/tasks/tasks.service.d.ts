import { PrismaService } from '../../prisma/prisma.service';
export declare class TasksService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(projectId?: string): Promise<{
        id: string;
        title: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        status: string;
        priority: string;
    }[]>;
    create(input: {
        projectId: string;
        title: string;
        status: string;
        priority: string;
    }): Promise<{
        id: string;
        title: string;
        createdAt: Date;
        updatedAt: Date;
        projectId: string;
        status: string;
        priority: string;
    }>;
}
