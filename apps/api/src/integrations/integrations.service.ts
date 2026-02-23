import { Injectable, NotFoundException } from '@nestjs/common';
import { DataStoreService } from '../common/data-store.service';
import { IntegrationProvider } from './integrations.types';

@Injectable()
export class IntegrationsService {
  constructor(private readonly store: DataStoreService) {}

  list() {
    return this.store.listIntegrations();
  }

  connect(provider: IntegrationProvider) {
    return this.store.connectIntegration(provider);
  }

  disconnect(provider: IntegrationProvider) {
    const item = this.store.disconnectIntegration(provider);
    if (!item) {
      throw new NotFoundException('Integration not found');
    }
    return item;
  }
}
