import { UserSummary } from '../users';

export type ProjectStatus = 'planning' | 'active' | 'on-hold' | 'done';

export interface ProjectMilestone {
  id: string;
  title: string;
  dueDate: string;
  completed: boolean;
}

export interface ProjectMetrics {
  progressPercent: number;
  openTodos: number;
  doneTodos: number;
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  status: ProjectStatus;
  startDate: string;
  endDate?: string;
  owner: UserSummary;
  members: UserSummary[];
  milestones: ProjectMilestone[];
  metrics: ProjectMetrics;
}
