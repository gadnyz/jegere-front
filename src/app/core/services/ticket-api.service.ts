import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Ticket } from '../models/ticket.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class TicketApiService extends ApiResourceService<Ticket> {
  constructor(http: HttpClient) {
    super(http, 'tickets');
  }
}
