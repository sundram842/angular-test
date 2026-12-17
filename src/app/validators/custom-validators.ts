import { AbstractControl, FormArray, ValidationErrors, ValidatorFn } from '@angular/forms';
import { StudentService } from '../services/student.service';

/** Fails when the value contains only spaces, e.g. "   ". */
export const noWhitespaceValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = control.value;
  return typeof value === 'string' && value.length > 0 && value.trim().length === 0 ? { whitespace: true } : null;
};

/** Fails when a FormArray has fewer than `min` items. */
export function minItemsValidator(min: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const length = (control as FormArray).length;
    return length >= min ? null : { minItems: { required: min, actual: length } };
  };
}

/**
 * Fails when another student already uses this email.
 * `currentId` returns the id being edited (so a student can keep their own email).
 */
export function uniqueEmailValidator(service: StudentService, currentId: () => number | null): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const email = String(control.value ?? '').trim().toLowerCase();
    if (!email) {
      return null;
    }
    const taken = service.students().some((s) => s.email.toLowerCase() === email && s.id !== currentId());
    return taken ? { emailTaken: true } : null;
  };
}
