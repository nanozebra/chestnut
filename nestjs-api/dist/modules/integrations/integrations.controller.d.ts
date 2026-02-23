export declare class IntegrationsController {
    list(): {
        integrations: never[];
    };
    connect(body: {
        provider: string;
    }): {
        connected: boolean;
        provider: string;
    };
    sync(provider: string): {
        queued: boolean;
        provider: string;
    };
}
