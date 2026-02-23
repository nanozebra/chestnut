import { IntegrationsService } from './integrations.service';
import { UpdateIntegrationDto } from './dto/update-integration.dto';
export declare class IntegrationsController {
    private readonly integrations;
    constructor(integrations: IntegrationsService);
    list(): import("./integrations.types").IntegrationRecord[];
    connect(dto: UpdateIntegrationDto): import("./integrations.types").IntegrationRecord;
    disconnect(dto: UpdateIntegrationDto): import("./integrations.types").IntegrationRecord;
}
