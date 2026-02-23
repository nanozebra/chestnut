import { Controller, Get } from '@nestjs/common';

@Controller('sync')
export class SyncController {
  @Get('state')
  state() {
    return { log: [], queueLength: 0 };
  }
}
