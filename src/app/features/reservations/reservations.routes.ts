import { Routes } from '@angular/router';

import { ReservationFormPageComponent } from './pages/reservation-form-page/reservation-form-page.component';
import { ReservationListPageComponent } from './pages/reservation-list-page/reservation-list-page.component';

export const RESERVATIONS_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'new'
  },
  {
    path: 'new',
    component: ReservationFormPageComponent
  },
  {
    path: 'analysis',
    component: ReservationListPageComponent
  },
  {
    path: ':id/edit',
    component: ReservationFormPageComponent
  }
];
