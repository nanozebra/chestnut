import { AiService } from './ai.service';
import { AssistantQueryDto } from './dto/assistant-query.dto';
export declare class AiController {
    private readonly ai;
    constructor(ai: AiService);
    summary(projectId?: string): {
        projects: (import("../projects/projects.types").ProjectRecord | undefined)[];
        stats: {
            totalTasks: number;
            overdueTasks: number;
            blockedTasks: number;
        };
        suggestions: string[];
    };
    query(dto: AssistantQueryDto): {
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
}
