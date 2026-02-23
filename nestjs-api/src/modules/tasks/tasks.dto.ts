import { IsIn, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateTaskDto {
  @IsNotEmpty()
  projectId!: string;

  @IsNotEmpty()
  title!: string;

  @IsOptional()
  @IsIn(['backlog', 'in_progress', 'in_review', 'blocked', 'done', 'archived'])
  status?: 'backlog' | 'in_progress' | 'in_review' | 'blocked' | 'done' | 'archived';

  @IsOptional()
  @IsIn(['critical', 'high', 'medium', 'low', 'backlog'])
  priority?: 'critical' | 'high' | 'medium' | 'low' | 'backlog';
}
