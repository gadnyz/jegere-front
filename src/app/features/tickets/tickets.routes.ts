import { Routes } from '@angular/router';

import { TicketDetailPageComponent } from './pages/ticket-detail-page/ticket-detail-page.component';
import { TicketListPageComponent } from './pages/ticket-list-page/ticket-list-page.component';
import { TicketsBySchedulePageComponent } from './pages/tickets-by-schedule-page/tickets-by-schedule-page.component';

export const TICKETS_ROUTES: Routes = [
  {
    path: '',
    component: TicketsBySchedulePageComponent
  },
  {
    path: 'list',
    component: TicketListPageComponent
  },
  {
    path: ':id',
    component: TicketDetailPageComponent,
    data: { hideChrome: true }
  }
];
