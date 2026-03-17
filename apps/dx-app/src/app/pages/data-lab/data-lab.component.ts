import { CommonModule, JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

interface ApiStatus {
  service: string;
  uptime: number;
  timestamp: string;
}

interface ApiUser {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-data-lab',
  standalone: true,
  imports: [CommonModule, JsonPipe],
  templateUrl: './data-lab.component.html',
  styleUrl: './data-lab.component.scss',
})
export class DataLabComponent {
  private readonly http = inject(HttpClient);

  baseUrl = 'http://localhost:3000/api';
  loading = false;
  errorMessage = '';
  status: ApiStatus | null = null;
  users: ApiUser[] = [];

  loadStatus(): void {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<ApiStatus>(`${this.baseUrl}/status`).subscribe({
      next: (response) => {
        this.status = response;
        this.loading = false;
      },
      error: () => {
        this.errorMessage =
          'Status request failed. Start your Node API and check /status endpoint.';
        this.loading = false;
      },
    });
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.http.get<ApiUser[]>(`${this.baseUrl}/users`).subscribe({
      next: (response) => {
        this.users = response;
        this.loading = false;
      },
      error: () => {
        this.errorMessage =
          'Users request failed. Start your Node API and check /users endpoint.';
        this.loading = false;
      },
    });
  }
}
