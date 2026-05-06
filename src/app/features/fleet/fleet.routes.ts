import { Routes } from '@angular/router';

import { BusFormPageComponent } from './pages/bus-form-page/bus-form-page.component';
import { BusListPageComponent } from './pages/bus-list-page/bus-list-page.component';
import { DriverListPageComponent } from './pages/driver-list-page/driver-list-page.component';

export const FLEET_ROUTES: Routes = [
  {
    path: 'buses',
    component: BusListPageComponent
  },
  {
    path: 'buses/new',
    component: BusFormPageComponent
  },
  {
    path: 'buses/:id/edit',
    component: BusFormPageComponent
  },
  {
    path: 'drivers',
    component: DriverListPageComponent
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'buses'
  }
];
