import { CanDeactivateFn } from '@angular/router';

/** Any component that wants this guard must implement this method. */
export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

/**
 * ROUTE GUARD (CanDeactivate)
 * Asks for confirmation before leaving a form that has unsaved edits.
 */
export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
  if (component.hasUnsavedChanges()) {
    return confirm('You have unsaved changes. Do you really want to leave this page?');
  }
  return true;
};
