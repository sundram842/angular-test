import { Component, } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-angular-form',
  imports: [ReactiveFormsModule],
  templateUrl: './angular-form.html',
  styleUrl: './angular-form.css',
})
export class AngularForm {

  studentForm!: FormGroup;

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


      phones: this.fb.array([this.createPhoneControl()]
      )


    })

  }


  get f() {
    return this.studentForm.controls;
  }

  get phones():FormArray{
    return this.studentForm.get('phones') as FormArray
  }

  addPhone(){
    this.phones.push(this.createPhoneControl())
  }


  createPhoneControl(): FormControl {
    return this.fb.control('',
      [Validators.required]
    )

  }

  removePhoneNumber(i:number){
    this.phones.removeAt(i)
  }















}
