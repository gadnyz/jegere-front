import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse } from '../models/api-response.model';
import { Trip } from '../models/trip.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class TripApiService extends ApiResourceService<Trip> {
  constructor(http: HttpClient) {
    super(http, 'trips');
  }

  occupancy(id: number | string): Observable<ApiResponse<{ occupiedSeats: number; availableSeats: number }>> {
    return this.http.get<ApiResponse<{ occupiedSeats: number; availableSeats: number }>>(this.buildUrl(`/${id}/occupancy`));
  }
}
