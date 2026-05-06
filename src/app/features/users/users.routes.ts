import { Routes } from '@angular/router';

import { roleGuard } from '../../core/guards/role.guard';
import { UserFormPageComponent } from './pages/user-form-page/user-form-page.component';
import { UserListPageComponent } from './pages/user-list-page/user-list-page.component';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    canActivate: [roleGuard],
    data: { roles: ['ADMIN', 'MANAGER'] },
    component: UserListPageComponent
  },
  {
    path: 'new',
    canActivate: [roleGuard],
    data: { roles: ['ADMIN'] },
    component: UserFormPageComponent
  },
  {
    path: ':id/edit',
    canActivate: [roleGuard],
    data: { roles: ['ADMIN'] },
    component: UserFormPageComponent
  }
];
