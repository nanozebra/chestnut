import { DocumentsService } from './documents.service';
export declare class DocumentsController {
    private readonly documentsService;
    constructor(documentsService: DocumentsService);
    list(): Promise<{
        documents: {
            id: string;
            title: string;
            type: string;
            createdAt: Date;
            updatedAt: Date;
        }[];
    }>;
}
