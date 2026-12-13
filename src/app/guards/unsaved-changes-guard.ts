import { CanDeactivateFn } from '@angular/router';
import { Form } from '../form/form';

export const unsavedChangesGuard: CanDeactivateFn<Form> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {

  if(component.hasUnsavedChanges()){
    return confirm(
        'You have unsaved changes. Do you want to leave?'
      );
    
  }


  return true;
};
