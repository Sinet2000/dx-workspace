import { Route } from '@angular/router';
import { authResolver } from './routing/auth.resolver';
import { ROUTE_PATHS, ROUTE_TITLES } from '../models/app.constants';
import { HomeComponent } from './pages/home/home.component';
import { TodoComponent } from './pages/todo/todo.component';
import { DataLabComponent } from './pages/data-lab/data-lab.component';

export const appRoutes: Route[] = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: ROUTE_PATHS.HOME,
  },
  {
    path: ROUTE_PATHS.HOME,
    component: HomeComponent,
    resolve: { auth: authResolver },
    data: { title: ROUTE_TITLES.HOME },
  },
  {
    path: ROUTE_PATHS.TODO,
    component: TodoComponent,
    resolve: { auth: authResolver },
    data: { title: ROUTE_TITLES.TODO },
  },
  {
    path: ROUTE_PATHS.DATA_LAB,
    component: DataLabComponent,
    resolve: { auth: authResolver },
    data: { title: ROUTE_TITLES.DATA_LAB },
  },
  {
    path: '**',
    redirectTo: ROUTE_PATHS.HOME,
  },
];
