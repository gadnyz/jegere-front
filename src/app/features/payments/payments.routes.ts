import { Routes } from '@angular/router';

import { PaymentFormPageComponent } from './pages/payment-form-page/payment-form-page.component';
import { PaymentListPageComponent } from './pages/payment-list-page/payment-list-page.component';

export const PAYMENTS_ROUTES: Routes = [
  {
    path: '',
    component: PaymentListPageComponent
  },
  {
    path: 'new',
    component: PaymentFormPageComponent
  },
  {
    path: ':id/edit',
    component: PaymentFormPageComponent
  }
];
