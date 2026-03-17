import { Project } from '../models';

export const PROJECTS: Project[] = [
  {
    id: 'p_1',
    name: 'Angular Learning Portal',
    summary: 'Hands-on app for routing, forms, and HTTP patterns',
    status: 'active',
    startDate: '2026-02-15T00:00:00.000Z',
    owner: {
      id: 'u_1',
      fullName: 'Anna Stone',
      email: 'anna.stone@example.dev',
    },
    members: [
      {
        id: 'u_1',
        fullName: 'Anna Stone',
        email: 'anna.stone@example.dev',
      },
      {
        id: 'u_2',
        fullName: 'Mark Vale',
        email: 'mark.vale@example.dev',
      },
    ],
    milestones: [
      {
        id: 'm_1',
        title: 'Routing and navigation',
        dueDate: '2026-03-20T00:00:00.000Z',
        completed: true,
      },
      {
        id: 'm_2',
        title: 'HTTP integration labs',
        dueDate: '2026-03-28T00:00:00.000Z',
        completed: false,
      },
    ],
    metrics: {
      progressPercent: 55,
      openTodos: 7,
      doneTodos: 9,
    },
  },
  {
    id: 'p_2',
    name: 'Node API Starter',
    summary: 'Simple fake API service used by Angular examples',
    status: 'planning',
    startDate: '2026-03-18T00:00:00.000Z',
    owner: {
      id: 'u_2',
      fullName: 'Mark Vale',
      email: 'mark.vale@example.dev',
    },
    members: [
      {
        id: 'u_2',
        fullName: 'Mark Vale',
        email: 'mark.vale@example.dev',
      },
    ],
    milestones: [
      {
        id: 'm_3',
        title: 'Create typed route handlers',
        dueDate: '2026-03-22T00:00:00.000Z',
        completed: false,
      },
    ],
    metrics: {
      progressPercent: 10,
      openTodos: 5,
      doneTodos: 0,
    },
  },
];
