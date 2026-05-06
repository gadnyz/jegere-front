import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Site } from '../models/site.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class SiteApiService extends ApiResourceService<Site> {
  constructor(http: HttpClient) {
    super(http, 'sites');
  }
}
