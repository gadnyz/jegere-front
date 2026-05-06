import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Reservation } from '../models/reservation.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class ReservationApiService extends ApiResourceService<Reservation> {
  constructor(http: HttpClient) {
    super(http, 'reservations');
  }
}
