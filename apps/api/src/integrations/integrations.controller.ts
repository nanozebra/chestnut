import { Body, Controller, Get, Patch, Post } from '@nestjs/common';
import { IntegrationsService } from './integrations.service';
import { UpdateIntegrationDto } from './dto/update-integration.dto';

@Controller('integrations')
export class IntegrationsController {
  constructor(private readonly integrations: IntegrationsService) {}

  @Get()
  list() {
    return this.integrations.list();
  }

  @Post('connect')
  connect(@Body() dto: UpdateIntegrationDto) {
    return this.integrations.connect(dto.provider);
  }

  @Patch('disconnect')
  disconnect(@Body() dto: UpdateIntegrationDto) {
    return this.integrations.disconnect(dto.provider);
  }
}
