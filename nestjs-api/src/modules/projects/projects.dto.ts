import { IsIn, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateProjectDto {
  @IsNotEmpty()
  name!: string;

  @IsOptional()
  @IsIn(['active', 'archived', 'completed', 'paused'])
  status?: 'active' | 'archived' | 'completed' | 'paused';
}
