import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AutService } from '../service/aut-service';

export const canActivatesGuard: CanActivateFn = (route, state) => {

  const auth = inject(AutService);

  const router = inject(Router);

  if(auth.isLoggedIn) {
      return true;
  }

  return false;

  // return router.createUrlTree(['/login'])

  // return router.navigateByUrl('/login')

   
};
