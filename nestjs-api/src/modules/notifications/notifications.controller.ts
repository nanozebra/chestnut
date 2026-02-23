import { Controller, Get } from '@nestjs/common';

@Controller('notifications')
export class NotificationsController {
  @Get()
  list() {
    return { notifications: [], unreadCount: 0 };
  }
}
