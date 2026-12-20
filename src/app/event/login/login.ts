import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../service/auth';
import { Router, RouterModule } from '@angular/router';
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {

  constructor(private fb: FormBuilder,
    
    private auth:Auth,
    private router:Router
  
  ) {

  }


  loggedFormGroup!: FormGroup


  ngOnInit(): void {
    this.preParedLoggedInForm();
  }


  preParedLoggedInForm() {
    this.loggedFormGroup = this.fb.group({
      email:this.fb.control('', Validators.required),
      password:this.fb.control('', Validators.required)
    })
  }
onSubmit() {
  try {
    const payLoad = {
      email: this.loggedFormGroup.controls['email'].value ?? '',
      password: this.loggedFormGroup.controls['password'].value ?? ''
    };

    this.auth.login(payLoad).subscribe((res:any) => {
      localStorage.setItem('accessToken', res.data.accessToken);
      localStorage.setItem('refreshToken', res.data.refreshToken);
      this.router.navigate(['/event-list'])
    });

  } catch (err) {
    console.log('Error', err);
  }
}

}
