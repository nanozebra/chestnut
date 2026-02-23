import { Controller, Get } from '@nestjs/common';

@Controller('configs')
export class ConfigsController {
  @Get()
  list() {
    return { configs: [] };
  }
}
