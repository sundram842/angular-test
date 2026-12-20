import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Aut } from '../service/aut';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  loggedInFormGroup!:FormGroup;

  constructor(private fb:FormBuilder,
    private aut:Aut,
    private rout:Router
    
  ){}

  prepaidForm(){
    this.loggedInFormGroup = this.fb.group({
      email: this.fb.control('', [
        Validators.required
      ]),
       password: this.fb.control('', [
        Validators.required
      ])

    })
    
  }


  ngOnInit(): void {
   this.prepaidForm();
  }


  submit(){
    const payLoad = {
      email: this.loggedInFormGroup.controls['email'].value ?? '',
      password: this.loggedInFormGroup.controls['password'].value ?? ''
    }

    

    this.aut.login(payLoad).subscribe((res:any)=>{
      if(res.success){

        localStorage.setItem('accessToken', res.data.accessToken);
        localStorage.setItem('refreshToken', res.data.refreshToken)

          this.rout.navigate(['/event-list'])
      }
    })


    
  }

  // callApi(){
  //   this.aut.login().subscribe((res)=>{
  //     console.log(res);
      
  //   })
  // }

}
