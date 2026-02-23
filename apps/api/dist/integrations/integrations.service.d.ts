import { DataStoreService } from '../common/data-store.service';
import { IntegrationProvider } from './integrations.types';
export declare class IntegrationsService {
    private readonly store;
    constructor(store: DataStoreService);
    list(): import("./integrations.types").IntegrationRecord[];
    connect(provider: IntegrationProvider): import("./integrations.types").IntegrationRecord;
    disconnect(provider: IntegrationProvider): import("./integrations.types").IntegrationRecord;
}
