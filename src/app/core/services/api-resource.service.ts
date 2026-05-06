import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { ApiResponse } from '../models/api-response.model';

export abstract class ApiResourceService<T, TCreate = Partial<T>, TUpdate = Partial<T>> {
  constructor(
    protected readonly http: HttpClient,
    protected readonly resource: string
  ) {}

  list(): Observable<ApiResponse<T[]>> {
    return this.http.get<ApiResponse<T[]>>(this.buildUrl());
  }

  getById(id: number | string): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(this.buildUrl(`/${id}`));
  }

  create(payload: TCreate): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(this.buildUrl(), payload);
  }

  update(id: number | string, payload: TUpdate): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(this.buildUrl(`/${id}`), payload);
  }

  remove(id: number | string): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(this.buildUrl(`/${id}`));
  }

  protected buildUrl(path = ''): string {
    return `${environment.apiUrl}/${this.resource}${path}`;
  }
}
