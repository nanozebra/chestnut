import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { AiService } from './ai.service';
import { AssistantQueryDto } from './dto/assistant-query.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly ai: AiService) {}

  @Get('summary')
  summary(@Query('projectId') projectId?: string) {
    return this.ai.summarizeWorkspace(projectId);
  }

  @Post('query')
  query(@Body() dto: AssistantQueryDto) {
    return this.ai.interpretCommand(dto.prompt);
  }
}
