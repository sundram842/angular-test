import { inject } from '@angular/core';
import { CanMatchFn } from '@angular/router';
import { AutService } from '../service/aut-service';

export const canMathGuardGuard: CanMatchFn = (route, segments) => {
  const auth = inject(AutService);

  return auth.role === 'admin';
};
