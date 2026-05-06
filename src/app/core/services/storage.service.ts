import { Injectable } from '@angular/core';

import { Role, User } from '../models/user.model';

const TOKEN_KEY = 'auth.token';
const USER_KEY = 'auth.user';
const ROLE_KEY = 'auth.role';

@Injectable({ providedIn: 'root' })
export class StorageService {
  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  setToken(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  }

  clearToken(): void {
    localStorage.removeItem(TOKEN_KEY);
  }

  getUser(): User | null {
    const rawUser = localStorage.getItem(USER_KEY);
    return rawUser ? (JSON.parse(rawUser) as User) : null;
  }

  setUser(user: User): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.setRole(user.role);
  }

  clearUser(): void {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(ROLE_KEY);
  }

  getRole(): Role | null {
    const role = localStorage.getItem(ROLE_KEY);
    return role as Role | null;
  }

  setRole(role: Role): void {
    localStorage.setItem(ROLE_KEY, role);
  }

  clear(): void {
    this.clearToken();
    this.clearUser();
  }
}
