import { Body, Controller, Get, Param, Post } from '@nestjs/common';

@Controller('integrations')
export class IntegrationsController {
  @Get()
  list() {
    return { integrations: [] };
  }

  @Post('connect')
  connect(@Body() body: { provider: string }) {
    return { connected: true, provider: body.provider };
  }

  @Post('sync/:provider')
  sync(@Param('provider') provider: string) {
    return { queued: true, provider };
  }
}
