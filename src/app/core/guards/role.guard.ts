import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivateFn, Router } from '@angular/router';

import { AuthStateService } from '../services/auth-state.service';
import { Role } from '../models/user.model';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authState = inject(AuthStateService);
  const router = inject(Router);
  const expectedRoles = (route.data['roles'] as Role[] | undefined) ?? [];
  const userRole = authState.currentUser?.role;

  if (expectedRoles.length === 0 || (userRole && expectedRoles.includes(userRole))) {
    return true;
  }

  return router.createUrlTree(['/reservations/new']);
};
