import { Component } from '@angular/core';
import { AbstractControl, FormArray, FormControl, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

@Component({
  selector: 'app-angular-form',
  imports: [FormsModule,ReactiveFormsModule],
  templateUrl: './angular-form.html',
  styleUrl: './angular-form.css',
})
export class AngularForm {
  
  genders = ['Male', 'Female', 'Other'];

  maxDob = this.getMaxDob();

  registrationForm = new FormGroup({

    firstName: new FormControl('', {
      // nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(20)
      ]
    }),

    lastName: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.maxLength(20)
      ]
    }),

    dob: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        this.ageValidator
      ]
    }),

    phoneNumbers: new FormArray(
      [this.createPhoneControl()],
      [
        Validators.required,
        this.duplicatePhoneValidator
      ]
    ),

    gender: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required]
    })

  });


  // Create an individual phone control

  createPhoneControl(value = '') {
    return new FormControl(value, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.pattern(/^[0-9]+$/)
      ]
    });
  }


  // Get form controls

  get f() {
    return this.registrationForm.controls;
  }


  // Get phone number FormArray

  get phoneNumbers() {
    return this.registrationForm.controls.phoneNumbers;
  }


  // Add phone number

  addPhone() {
    this.phoneNumbers.push(this.createPhoneControl());
  }


  // Remove a particular phone number

  removePhone(index: number) {
    this.phoneNumbers.removeAt(index);
    this.phoneNumbers.markAsTouched();
  }


  // Delete all phone numbers

  clearPhones() {
    this.phoneNumbers.clear();
    this.phoneNumbers.markAsTouched();
  }


  // Maximum allowed date of birth

  getMaxDob(): string {
    const today = new Date();

    today.setFullYear(today.getFullYear() - 18);

    const year = today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, '0');

    const day = String(
      today.getDate()
    ).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }


  // Custom age validation

  ageValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    if (!control.value) {
      return null;
    }

    const dob = new Date(control.value + 'T00:00:00');
    const today = new Date();

    if (Number.isNaN(dob.getTime())) {
      return { invalidDate: true };
    }

    let age = today.getFullYear() - dob.getFullYear();

    const monthDifference =
      today.getMonth() - dob.getMonth();

    if (
      monthDifference < 0 ||
      (
        monthDifference === 0 &&
        today.getDate() < dob.getDate()
      )
    ) {
      age--;
    }

    if (age < 18) {
      return { minimumAge: true };
    }

    return null;
  }


  // Custom duplicate phone validation

  duplicatePhoneValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const phones = control.value as string[];

    const validPhones = phones.filter(
      phone => phone !== ''
    );

    const uniquePhones = new Set(validPhones);

    if (uniquePhones.size !== validPhones.length) {
      return { duplicatePhone: true };
    }

    return null;
  }


  // Handle gender checkbox

  selectGender(gender: string, event: Event) {

    const input = event.target as HTMLInputElement;

    this.f.gender.setValue(
      input.checked ? gender : ''
    );

    this.f.gender.markAsTouched();
    this.f.gender.markAsDirty();
  }


  // Update an individual field

  updateFirstName() {
    this.f.firstName.setValue('Sundram');
  }


  // Set values for the entire form

  setFormValue() {

    this.phoneNumbers.clear();

    this.phoneNumbers.push(this.createPhoneControl());
    this.phoneNumbers.push(this.createPhoneControl());

    this.registrationForm.setValue({
      firstName: 'Sundram',
      lastName: 'Kumar',
      dob: '1998-05-15',
      phoneNumbers: [
        '9876543210',
        '9123456780'
      ],
      gender: 'Male'
    });
  }


  // Update selected fields

  patchFormValue() {

    this.registrationForm.patchValue({
      firstName: 'Abhishek',
      gender: 'Male'
    });
  }


  // Submit form

  onSubmit() {

    if (this.registrationForm.invalid) {

      this.registrationForm.markAllAsTouched();

      return;
    }

    console.log(
      this.registrationForm.getRawValue()
    );
  }

}
