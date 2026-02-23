import { IsOptional, IsString } from 'class-validator';

export class AssistantQueryDto {
  @IsString()
  prompt!: string;

  @IsOptional()
  @IsString()
  projectId?: string;
}
