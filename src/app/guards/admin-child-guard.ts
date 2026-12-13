import { CanActivateChildFn } from '@angular/router';

export const adminChildGuard: CanActivateChildFn = (childRoute, state) => {
  
  return true;
};
