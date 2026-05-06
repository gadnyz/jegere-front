import { Routes } from '@angular/router';

import { AdminDashboardPageComponent } from './pages/admin-dashboard-page/admin-dashboard-page.component';
import { DashboardPageComponent } from './pages/dashboard-page/dashboard-page.component';
import { ReceptionistDashboardPageComponent } from './pages/receptionist-dashboard-page/receptionist-dashboard-page.component';

export const DASHBOARD_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'admin'
  },
  {
    path: 'admin',
    component: AdminDashboardPageComponent
  },
  {
    path: 'receptionist',
    component: ReceptionistDashboardPageComponent
  },
  {
    path: 'legacy',
    component: DashboardPageComponent
  }
];
