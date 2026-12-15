import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { canMathGuardGuard } from './can-math-guard-guard';

describe('canMathGuardGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => canMathGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
