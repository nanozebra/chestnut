import { Body, Controller, Get, Post } from '@nestjs/common';

@Controller('calendar')
export class CalendarController {
  @Get('events')
  events() {
    return { events: [] };
  }

  @Post('schedule-from-text')
  scheduleFromText(@Body() body: { text: string }) {
    return {
      parsed: {
        title: 'Scheduled via AI parser',
        description: body.text,
      },
      nextStep: 'POST /api/calendar/events',
    };
  }
}
