import { CanDeactivateFn } from '@angular/router';
import { EditProduct } from '../edit-product/edit-product';

export const unsavechangeGuard:

CanDeactivateFn<EditProduct> = (
  component,
) => {
  
  if(component.hasUnsaveChange()){

    return confirm(
      'You have unsave changes. do you want to leave ?'
    )
      
  }
  
  return true;
};
