import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiStatus, ApiUser } from '../models/users.models';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api';

  getStatus(): Observable<ApiStatus> {
    return this.http.get<ApiStatus>(`${this.baseUrl}/status`);
  }

  getUsers(): Observable<ApiUser[]> {
    return this.http.get<ApiUser[]>(`${this.baseUrl}/users`);
  }
}
