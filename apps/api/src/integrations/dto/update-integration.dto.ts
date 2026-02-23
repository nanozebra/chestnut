import { IsEnum } from 'class-validator';
import { IntegrationProvider } from '../integrations.types';

export class UpdateIntegrationDto {
  @IsEnum(IntegrationProvider)
  provider!: IntegrationProvider;
}
