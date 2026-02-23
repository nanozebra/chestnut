import { IsEnum, IsIn, IsInt, IsOptional, IsString, Max, Min } from 'class-validator';
import { ProjectPriority, ProjectStatus } from '../projects.types';

export class CreateProjectDto {
  @IsString()
  name!: string;

  @IsString()
  description!: string;

  @IsEnum(ProjectPriority)
  priority!: ProjectPriority;

  @IsEnum(ProjectStatus)
  status!: ProjectStatus;

  @IsIn(['cloud', 'local', 'gateway'])
  storageType!: 'cloud' | 'local' | 'gateway';

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  progress?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  teamCount?: number;
}
