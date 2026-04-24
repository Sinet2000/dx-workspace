import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  BehaviorSubject,
  Subject,
  catchError,
  map,
  of,
  shareReplay,
  startWith,
  switchMap,
} from 'rxjs';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { MessageModule } from 'primeng/message';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

import { ApiUser } from '../../models/users.models';
import { UsersService } from '../../services/users.service';

type UsersVm = {
  loading: boolean;
  users: ApiUser[];
  errorMessage: string;
};

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    CommonModule,
    ButtonModule,
    CardModule,
    MessageModule,
    TableModule,
    TagModule,
  ],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  private readonly usersService = inject(UsersService);

  private readonly loadUsersAction$ = new Subject<void>();
  readonly usersCount$ = new BehaviorSubject<number>(0);

  readonly usersVm$ = this.loadUsersAction$.pipe(
    switchMap(() =>
      this.usersService.getUsers().pipe(
        map(
          (users): UsersVm => ({
            loading: false,
            users,
            errorMessage: '',
          })
        ),
        startWith({
          loading: true,
          users: [],
          errorMessage: '',
        } as UsersVm),
        catchError(() =>
          of({
            loading: false,
            users: [],
            errorMessage:
              'Users request failed. Start your Node API and check /users endpoint.',
          } as UsersVm)
        )
      )
    ),
    map((vm) => {
      this.usersCount$.next(vm.users.length);
      return vm;
    }),
    startWith({
      loading: false,
      users: [],
      errorMessage: '',
    } as UsersVm),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  loadUsers(): void {
    this.loadUsersAction$.next();
  }
}
