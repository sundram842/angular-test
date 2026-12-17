import { Directive, TemplateRef, ViewContainerRef, effect, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

/**
 * STRUCTURAL DIRECTIVE
 * Adds its template to the DOM only when the user is logged in (like a custom *ngIf).
 *
 * Usage: <nav *appIfLoggedIn>...</nav>
 */
@Directive({ selector: '[appIfLoggedIn]' })
export class IfLoggedInDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly auth = inject(AuthService);
  private hasView = false;

  constructor() {
    // Re-runs automatically whenever the login state changes.
    effect(() => {
      const loggedIn = this.auth.isLoggedIn();
      if (loggedIn && !this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (!loggedIn && this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    });
  }
}
