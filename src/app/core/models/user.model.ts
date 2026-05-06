export type Role = 'ADMIN' | 'MANAGER' | 'AGENT' | 'DRIVER';

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: Role;
  active: boolean;
}
