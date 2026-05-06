import { Routes } from '@angular/router';

import { roleGuard } from '../../core/guards/role.guard';
import { BusOccupancyReportPageComponent } from './pages/bus-occupancy-report-page/bus-occupancy-report-page.component';
import { SalesReportPageComponent } from './pages/sales-report-page/sales-report-page.component';
import { SitePerformancePageComponent } from './pages/site-performance-page/site-performance-page.component';

export const REPORTS_ROUTES: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'sales'
  },
  {
    path: 'sales',
    canActivate: [roleGuard],
    data: { roles: ['ADMIN', 'MANAGER'] },
    component: SalesReportPageComponent
  },
  {
    path: 'site-performance',
    canActivate: [roleGuard],
    data: { roles: ['ADMIN', 'MANAGER'] },
    component: SitePerformancePageComponent
  },
  {
    path: 'bus-occupancy',
    canActivate: [roleGuard],
    data: { roles: ['ADMIN', 'MANAGER'] },
    component: BusOccupancyReportPageComponent
  }
];
