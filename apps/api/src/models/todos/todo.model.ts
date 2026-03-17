import { UserSummary } from '../users';

export type TodoPriority = 'low' | 'medium' | 'high' | 'urgent';
export type TodoStatus = 'todo' | 'in-progress' | 'blocked' | 'done';

export interface TodoTag {
  id: string;
  name: string;
  color: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  completed: boolean;
}

export interface TodoItem {
  id: string;
  title: string;
  description?: string;
  priority: TodoPriority;
  status: TodoStatus;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
  assignee?: UserSummary;
  tags: TodoTag[];
  checklist: ChecklistItem[];
}
