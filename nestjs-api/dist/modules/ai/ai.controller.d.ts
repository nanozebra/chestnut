export declare class AiController {
    chat(body: {
        messages: Array<{
            role: string;
            content: string;
        }>;
    }): {
        content: string;
        actions: never[];
    };
    suggestions(): {
        suggestions: {
            type: string;
            text: string;
            action: string;
        }[];
    };
}
