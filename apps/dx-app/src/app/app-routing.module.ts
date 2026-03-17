import { RouterModule, Routes } from '@angular/router';
import { authResolver } from './routing/auth.resolver';
import { ROUTE_TITLES } from '../models/app.constants';
import { NgModule } from '@angular/core';

const routes: Routes = [
  {
    path: '',
    resolve: { auth: authResolver },
    data: { title: ROUTE_TITLES.HOME },
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

export const appRoutes = routes;
