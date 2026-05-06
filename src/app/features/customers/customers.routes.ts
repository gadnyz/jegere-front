import { Routes } from '@angular/router';

import { CustomerFormPageComponent } from './pages/customer-form-page/customer-form-page.component';
import { CustomerListPageComponent } from './pages/customer-list-page/customer-list-page.component';

export const CUSTOMERS_ROUTES: Routes = [
  {
    path: '',
    component: CustomerListPageComponent
  },
  {
    path: 'new',
    component: CustomerFormPageComponent
  },
  {
    path: ':id/edit',
    component: CustomerFormPageComponent
  }
];
