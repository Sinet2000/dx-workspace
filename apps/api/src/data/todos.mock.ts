import { TodoItem } from '../models';

export const TODOS: TodoItem[] = [
  {
    id: 't_1',
    title: 'Set up Angular route guards',
    description: 'Prepare auth guard example for learning sessions',
    priority: 'high',
    status: 'in-progress',
    dueDate: '2026-03-25T00:00:00.000Z',
    createdAt: '2026-03-01T08:00:00.000Z',
    updatedAt: '2026-03-10T12:00:00.000Z',
    assignee: {
      id: 'u_1',
      fullName: 'Anna Stone',
      email: 'anna.stone@example.dev',
    },
    tags: [
      { id: 'tag_1', name: 'angular', color: '#dd0031' },
      { id: 'tag_2', name: 'routing', color: '#2563eb' },
    ],
    checklist: [
      { id: 'c_1', label: 'Create guard', completed: true },
      { id: 'c_2', label: 'Attach to routes', completed: false },
    ],
  },
  {
    id: 't_2',
    title: 'Add paged users endpoint',
    priority: 'medium',
    status: 'todo',
    dueDate: '2026-03-30T00:00:00.000Z',
    createdAt: '2026-03-05T09:20:00.000Z',
    updatedAt: '2026-03-05T09:20:00.000Z',
    assignee: {
      id: 'u_2',
      fullName: 'Mark Vale',
      email: 'mark.vale@example.dev',
    },
    tags: [{ id: 'tag_3', name: 'api', color: '#0f172a' }],
    checklist: [{ id: 'c_3', label: 'Create model types', completed: true }],
  },
  {
    id: 't_3',
    title: 'Write component integration notes',
    priority: 'low',
    status: 'done',
    createdAt: '2026-03-02T07:00:00.000Z',
    updatedAt: '2026-03-06T18:00:00.000Z',
    tags: [{ id: 'tag_4', name: 'docs', color: '#475569' }],
    checklist: [
      { id: 'c_4', label: 'Document API contracts', completed: true },
      { id: 'c_5', label: 'Share with UI team', completed: true },
    ],
  },
];
