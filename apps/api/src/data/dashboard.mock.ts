import { DashboardSummary } from '../models';

export const DASHBOARD_SUMMARY: DashboardSummary = {
  totalUsers: 24,
  activeUsers: 18,
  totalTodos: 63,
  overdueTodos: 6,
  activeProjects: 4,
  recentActivity: [
    {
      id: 'a_1',
      action: 'Created todo: Add paged users endpoint',
      actor: { id: 'u_2', name: 'Mark Vale' },
      createdAt: '2026-03-16T09:10:00.000Z',
    },
    {
      id: 'a_2',
      action: 'Completed milestone: Routing and navigation',
      actor: { id: 'u_1', name: 'Anna Stone' },
      createdAt: '2026-03-15T15:45:00.000Z',
    },
  ],
};
