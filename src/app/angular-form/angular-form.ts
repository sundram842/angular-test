import { Component, } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { ValidationError } from '@angular/forms/signals';

@Component({
  selector: 'app-angular-form',
  imports: [ReactiveFormsModule],
  templateUrl: './angular-form.html',
  styleUrl: './angular-form.css',
})
export class AngularForm {

  studentForm!: FormGroup;

  courses: any = [

    {
      id: 1, name: 'B.tech'
    },
    {
      id: 2, name: 'B.Sc'
    },
     {
      id: 3, name: 'MBA'
    }

  ]

  specializations =  [
    {
      id:101, coursesId: 1, name: 'Computer science'
    },
     {
      id:102, coursesId: 1, name: 'ECE'
    },
      {
      id:103, coursesId: 1, name: 'Civil'
    },

       {
      id:104, coursesId: 2, name: 'Physics'
    },
      {
      id:105, coursesId: 2, name: 'Math'
    },
  {
      id:106, coursesId: 3, name: 'Finance'
    },
     {
      id:107, coursesId: 3, name: 'Marketing'
    },
  ]

  filterSpecializations:any = [];

  constructor(private fb: FormBuilder) {

    // Initialize the reactive form

    this.studentForm = this.fb.group({
      // firstName: ['', [
      //   Validators.required,
      //   Validators.minLength(3),
      //   Validators.maxLength(30)
      // ]],

      // lastName:['',[
      //    Validators.maxLength(30)
      // ]],

      firstName: this.fb.control('', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30)
      ]),

      lastName: this.fb.control('', [
        Validators.maxLength(30)
      ]),


      phones: this.fb.array(
        [this.createPhoneControl()],
        [this.uniquePhoneValidator]
      ),

      dob: this.fb.control('', [Validators.required]),

      gender: this.fb.control('', [Validators.required]),

      courseId: this.fb.control('',[Validators.required]),
      branchId: this.fb.control('',[Validators.required]),
      agree: this.fb.control('')


    })


    this.f['courseId'].valueChanges.subscribe((value)=>{
      this.filterSpecializations =  this.specializations.filter((v)=> v.coursesId ===  Number(value) )

      console.log(this.filterSpecializations);
      
      
    })

  }


  get f() {
    return this.studentForm.controls;
  }


  get phones(): FormArray {
    return this.studentForm.get('phones') as FormArray
  }


  addPhone() {
    this.phones.push(this.createPhoneControl())
  }


  createPhoneControl(): FormControl {
    return this.fb.control('',
      [Validators.required,
      Validators.pattern(/^[0-9]+$/),
      Validators.min(10),
      Validators.max(10)
      ]
    )

  }


  uniquePhoneValidator(control: AbstractControl): ValidationErrors | null {

    // console.log('control',control);

    const filterPhoneNumber = control.value.filter((phone: string) => phone !== '');

    const uniquePhone = new Set(filterPhoneNumber)

    if (filterPhoneNumber.length !== uniquePhone.size) {
      return {
        duplicateNumber: 'true'
      }
    }
    return null;

  }

  removePhoneNumber(i: number) {
    this.phones.removeAt(i)
  }


  onSubmit(){
    console.log(this.studentForm.value);
    
  }















}
