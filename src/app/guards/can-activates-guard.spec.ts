import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { canActivatesGuard } from './can-activates-guard';

describe('canActivatesGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => canActivatesGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
