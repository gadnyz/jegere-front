import { Routes } from '@angular/router';

import { TripFormPageComponent } from './pages/trip-form-page/trip-form-page.component';
import { TripListPageComponent } from './pages/trip-list-page/trip-list-page.component';
import { TripOccupancyPageComponent } from './pages/trip-occupancy-page/trip-occupancy-page.component';

export const TRIPS_ROUTES: Routes = [
  {
    path: '',
    component: TripListPageComponent
  },
  {
    path: 'new',
    component: TripFormPageComponent
  },
  {
    path: ':id/edit',
    component: TripFormPageComponent
  },
  {
    path: ':id/occupancy',
    component: TripOccupancyPageComponent
  }
];
