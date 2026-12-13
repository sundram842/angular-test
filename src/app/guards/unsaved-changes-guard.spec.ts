import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { vi } from 'vitest';
import { routes } from '../app.routes';

describe('unsavedChangesGuard', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('prompts on leaving the form and respects Cancel and OK', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true);
    const harness = await RouterTestingHarness.create('/form');
    const router = TestBed.inject(Router);
    expect(confirm).not.toHaveBeenCalled();

    await harness.navigateByUrl('/home');
    expect(confirm).toHaveBeenCalledWith('You have unsaved changes. Do you want to leave?');
    expect(router.url).toBe('/form');

    await harness.navigateByUrl('/home');
    expect(confirm).toHaveBeenCalledTimes(2);
    expect(router.url).toBe('/home');
  });
});
