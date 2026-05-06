import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';
import { Bus, Driver } from '../models/fleet.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class FleetApiService extends ApiResourceService<Bus> {
  constructor(http: HttpClient) {
    super(http, 'fleet/buses');
  }

  listDrivers(): Observable<ApiResponse<Driver[]>> {
    return this.http.get<ApiResponse<Driver[]>>(`${environment.apiUrl}/fleet/drivers`);
  }
}
