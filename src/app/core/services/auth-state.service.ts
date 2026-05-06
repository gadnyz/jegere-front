import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

import { User } from '../models/user.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly tokenSubject: BehaviorSubject<string | null>;
  private readonly userSubject: BehaviorSubject<User | null>;

  readonly token$: Observable<string | null>;
  readonly user$: Observable<User | null>;

  constructor(private readonly storageService: StorageService) {
    this.tokenSubject = new BehaviorSubject<string | null>(this.storageService.getToken());
    this.userSubject = new BehaviorSubject<User | null>(this.storageService.getUser());
    this.token$ = this.tokenSubject.asObservable();
    this.user$ = this.userSubject.asObservable();
  }

  get isAuthenticated(): boolean {
    return Boolean(this.tokenSubject.value);
  }

  get currentUser(): User | null {
    return this.userSubject.value;
  }

  signIn(token: string, user: User): void {
    this.storageService.setToken(token);
    this.storageService.setUser(user);
    this.tokenSubject.next(token);
    this.userSubject.next(user);
  }

  signOut(): void {
    this.storageService.clear();
    this.tokenSubject.next(null);
    this.userSubject.next(null);
  }
}
