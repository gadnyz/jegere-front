import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { ApiResponse } from '../models/api-response.model';
import { ReportSummaryStats } from '../models/report-summary.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class ReportApiService extends ApiResourceService<ReportSummaryStats> {
  constructor(http: HttpClient) {
    super(http, 'reports');
  }

  sales(): Observable<ApiResponse<Array<{ label: string; amount: number }>>> {
    return this.http.get<ApiResponse<Array<{ label: string; amount: number }>>>(this.buildUrl('/sales'));
  }

  sitePerformance(): Observable<ApiResponse<Array<{ siteName: string; occupancyRate: number }>>> {
    return this.http.get<ApiResponse<Array<{ siteName: string; occupancyRate: number }>>>(this.buildUrl('/site-performance'));
  }

  busOccupancy(): Observable<ApiResponse<Array<{ busLabel: string; occupancyRate: number }>>> {
    return this.http.get<ApiResponse<Array<{ busLabel: string; occupancyRate: number }>>>(this.buildUrl('/bus-occupancy'));
  }
}
