import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Payment } from '../models/payment.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class PaymentApiService extends ApiResourceService<Payment> {
  constructor(http: HttpClient) {
    super(http, 'payments');
  }
}
