import { PagedResponse } from '../common';
import { TodoItem } from './todo.model';

export type TodoListResponse = PagedResponse<TodoItem>;
