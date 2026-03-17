export interface ActivityActor {
  id: string;
  name: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  actor: ActivityActor;
  createdAt: string;
}

export interface DashboardSummary {
  totalUsers: number;
  activeUsers: number;
  totalTodos: number;
  overdueTodos: number;
  activeProjects: number;
  recentActivity: ActivityLog[];
}
