import { PrismaService } from '../../prisma/prisma.service';
export declare class DocumentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(): Promise<{
        id: string;
        title: string;
        type: string;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
}
