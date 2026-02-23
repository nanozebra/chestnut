export enum ProjectStatus {
  ACTIVE = 'active',
  SYNCING = 'syncing',
  OFFLINE = 'offline',
}

export enum ProjectPriority {
  CRITICAL = 'critical',
  HIGH = 'high',
  MEDIUM = 'medium',
  LOW = 'low',
}

export interface ProjectRecord {
  id: string;
  name: string;
  description: string;
  priority: ProjectPriority;
  status: ProjectStatus;
  storageType: 'cloud' | 'local' | 'gateway';
  teamCount: number;
  progress: number;
  createdAt: string;
  updatedAt: string;
}
