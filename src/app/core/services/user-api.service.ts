import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { User } from '../models/user.model';
import { ApiResourceService } from './api-resource.service';

@Injectable({ providedIn: 'root' })
export class UserApiService extends ApiResourceService<User> {
  constructor(http: HttpClient) {
    super(http, 'users');
  }
}
