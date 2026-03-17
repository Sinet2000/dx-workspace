import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

type TodoFilter = 'all' | 'open' | 'done';

interface TodoItem {
  id: number;
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.scss',
})
export class TodoComponent {
  newTask = '';
  filter: TodoFilter = 'all';
  private nextId = 4;

  todos: TodoItem[] = [
    { id: 1, title: 'Read Angular routing docs', done: false },
    { id: 2, title: 'Create first standalone component', done: true },
    { id: 3, title: 'Connect navbar with router links', done: false },
  ];

  get filteredTodos(): TodoItem[] {
    if (this.filter === 'open') return this.todos.filter((todo) => !todo.done);
    if (this.filter === 'done') return this.todos.filter((todo) => todo.done);
    return this.todos;
  }

  addTodo(): void {
    const title = this.newTask.trim();
    if (!title) return;

    this.todos = [{ id: this.nextId++, title, done: false }, ...this.todos];
    this.newTask = '';
  }

  toggleTodo(id: number): void {
    this.todos = this.todos.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    );
  }

  removeTodo(id: number): void {
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
}
