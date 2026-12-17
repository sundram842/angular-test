import { ChangeDetectorRef, Component, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ValidationErrors, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-angular-form1',
  imports: [ReactiveFormsModule],
  templateUrl: './angular-form1.html',
  styleUrl: './angular-form1.css',
})
export class AngularForm1 {

  studentForm: FormGroup;

  filteredSpecializations:any;

  // Main courses
  courses = [
    { id: 1, name: 'B.Tech' },
    { id: 2, name: 'B.Sc' },
    { id: 3, name: 'MBA' }
  ];

  // Specializations mapped to main courses
  specializations = [
    { id: 101, courseId: 1, name: 'Computer Science' },
    { id: 102, courseId: 1, name: 'Mechanical Engineering' },
    { id: 103, courseId: 1, name: 'Civil Engineering' },

    { id: 201, courseId: 2, name: 'Physics' },
    { id: 202, courseId: 2, name: 'Mathematics' },

    { id: 301, courseId: 3, name: 'Finance' },
    { id: 302, courseId: 3, name: 'Marketing' }
  ];

  // Constructor-based dependency injection
  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private destroyRef: DestroyRef
  ) {

    // Initialize the reactive form
    this.studentForm = this.fb.group({

      firstName: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30)
      ]],

      lastName: ['', [
        Validators.maxLength(30)
      ]],

      dob: ['', [
        Validators.required,
        this.ageValidator
      ]],

      phones: this.fb.array(
        [this.createPhoneControl()],
        [
          Validators.required,
          this.uniquePhoneValidator
        ]
      ),

      gender: ['', Validators.required],

      courseId: ['', Validators.required],

      branchId: ['', Validators.required],

      agree: [false, Validators.requiredTrue]

    });

    // Reset specialization when the course changes
    this.studentForm.get('courseId')!
      .valueChanges.subscribe((res)=>{
        if(res){
          this.filteredSpecializations = this.specializations.filter((item)=>item.courseId === Number(res));
          console.log(this.filteredSpecializations);
          
        }
        
      })

  }

  // Get individual form controls
  get f() {
    return this.studentForm.controls;
  }

  // Get phone number FormArray
  get phones(): FormArray {
    return this.studentForm.get('phones') as FormArray;
  }

  // Create a new phone number control
  createPhoneControl(): FormControl {

    return this.fb.control('', [
      Validators.required,
      Validators.pattern(/^[0-9]+$/)
    ]);

  }

  // Add a phone number
  addPhone() {

    this.phones.push(this.createPhoneControl());

  }

  // Remove a specific phone number
  removePhone(index: number) {

    if (this.phones.length > 1) {

      this.phones.removeAt(index);

    }

  }

  // Remove the last phone number
  removeLastPhone() {

    if (this.phones.length > 1) {

      this.phones.removeAt(this.phones.length - 1);

    }

  }

  // Custom validator: minimum age 18
  ageValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    if (!control.value) {
      return null;
    }

    const dob = new Date(
      control.value + 'T00:00:00'
    );

    if (isNaN(dob.getTime())) {
      return { invalidDate: true };
    }

    const today = new Date();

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

  // Custom validator: duplicate phone numbers
  uniquePhoneValidator(
    control: AbstractControl
  ): ValidationErrors | null {

    const phones = control.value
      .filter((phone: string) => !!phone);

    const uniquePhones = new Set(phones);

    if (phones.length !== uniquePhones.size) {

      return { duplicatePhone: true };

    }

    return null;

  }

  // Filter specializations based on selected course
  // get filteredSpecializations() {

  //   const courseId = Number(
  //     this.studentForm.get('courseId')?.value
  //   );

  //   return this.specializations.filter(
  //     item => item.courseId === courseId
  //   );

  // }

  // // Automatically focus and try to open specialization
  // onCourseChange(branchSelect: HTMLSelectElement) {

  //   if (!this.f['courseId'].value) {
  //     return;
  //   }

  //   // Render the updated specialization options
  //   this.cdr.detectChanges();

  //   branchSelect.focus();

  //   try {

  //     branchSelect.showPicker?.();

  //   } catch {

  //     // Fallback: the dropdown remains focused
  //     // if the browser prevents automatic opening.

  //   }

  // }

  // Update a single form control
  updateFirstName() {

    this.studentForm.get('firstName')
      ?.setValue('Sundram');

  }

  // Update the complete form
  setFormValue() {

    // First prepare two phone number controls
    this.phones.clear();

    this.addPhone();
    this.addPhone();

    this.studentForm.setValue({

      firstName: 'Rahul',
      lastName: 'Kumar',
      dob: '2000-05-15',
      phones: ['9876543210', '9123456780'],
      gender: 'Male',
      courseId: '1',
      branchId: '101',
      agree: true

    }, { emitEvent: false });

  }

  // Update selected form fields
  patchFormValue() {

    this.studentForm.patchValue({

      firstName: 'Amit',
      lastName: 'Sharma'

    });

  }

  // Submit the form
  onSubmit() {

    if (this.studentForm.invalid) {

      this.studentForm.markAllAsTouched();

      return;

    }

    console.log('Form data:', this.studentForm.value);

    alert('Registration successful');

  }

  // Reset the form
  resetForm() {

    this.phones.clear();

    this.addPhone();

    this.studentForm.reset({

      firstName: '',
      lastName: '',
      dob: '',
      phones: [''],
      gender: '',
      courseId: '',
      branchId: '',
      agree: false

    });

  }

}