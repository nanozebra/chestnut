import { Body, Controller, Get, Post } from '@nestjs/common';

@Controller('ai')
export class AiController {
  @Post('chat')
  chat(@Body() body: { messages: Array<{ role: string; content: string }> }) {
    const last = body.messages?.[body.messages.length - 1]?.content ?? '';
    return {
      content: `Nexus Assistant received: ${last}`,
      actions: [],
    };
  }

  @Get('suggestions')
  suggestions() {
    return {
      suggestions: [
        { type: 'warning', text: '1 overdue task needs attention', action: 'view_overdue' },
      ],
    };
  }
}
