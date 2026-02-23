import { DataStoreService } from '../common/data-store.service';
export declare class AiService {
    private readonly store;
    constructor(store: DataStoreService);
    summarizeWorkspace(projectId?: string): {
        projects: (import("../projects/projects.types").ProjectRecord | undefined)[];
        stats: {
            totalTasks: number;
            overdueTasks: number;
            blockedTasks: number;
        };
        suggestions: string[];
    };
    interpretCommand(prompt: string): {
        intent: string;
        confidence: number;
        parsed: {
            title: string;
            dueHint: string | null;
            query?: undefined;
        };
    } | {
        intent: string;
        confidence: number;
        parsed: {
            query: string;
            title?: undefined;
            dueHint?: undefined;
        };
    } | {
        intent: string;
        confidence: number;
        parsed: {
            title?: undefined;
            dueHint?: undefined;
            query?: undefined;
        };
    };
    private extractAfter;
}
