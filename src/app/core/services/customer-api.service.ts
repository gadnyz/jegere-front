import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Customer } from '../models/customer.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class CustomerApiService extends ApiResourceService<Customer> {
  constructor(http: HttpClient) {
    super(http, 'customers');
  }
}
