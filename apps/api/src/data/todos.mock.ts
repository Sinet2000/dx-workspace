import { PagedResponse, TodoItem } from '../models';
import { mockDataService } from './mock-data.service';

export function getMockTodo(seed?: number): TodoItem {
  return mockDataService.todo(seed);
}

export function getMockTodos(count = 30, seed?: number): TodoItem[] {
  return mockDataService.todos({ count, seed });
}

export function getMockTodosPage(
  page = 1,
  limit = 10,
  total = 80,
  seed?: number
): PagedResponse<TodoItem> {
  return mockDataService.todosPage({ page, limit, total, seed });
}
