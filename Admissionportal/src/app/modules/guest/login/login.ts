import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { Router } from '@angular/router';
import { AppService } from '../../../Service/app-service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {

  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private service: AppService
  ) {

    this.loginForm = this.fb.group({

      emailId: ['', Validators.required],

      password: ['', Validators.required]

    });

  }

  onLogin() {

  console.log(this.loginForm.value);

  if (this.loginForm.invalid) {
    return;
  }

  this.service.login(this.loginForm.value).subscribe({

    next: (res: any) => {

      console.log(res);

      // STORE SESSION
      sessionStorage.setItem('loginId', res.loginId);

      sessionStorage.setItem('candidateId', res.candidateId);

      sessionStorage.setItem('role', res.role);

      // ADMIN
      if (res.role.toLowerCase() === 'admin') {

        this.router.navigate(['/admin/dashboard']);

      }

     
       // CANDIDATE
      else if (res.role.toLowerCase() === 'candidate') {

        this.router.navigate(['/candidate/dashboard']);

      }

       // principal
      else if (res.role.toLowerCase() === 'principal') {

        this.router.navigate(['/principal/applicationstatus']);

      }
         // office
      else if (res.role.toLowerCase() === 'office') {

        this.router.navigate(['/office/office-home']);

      }

      // INTERVIEWER
      else if (res.role.toLowerCase() === 'interviewer') {

        this.router.navigate(['/interviewer/dashboard']);

      }

      else {

        alert('Invalid role');

      }

    },

    error: (err: any) => {

      console.log(err);

      alert('Invalid Email or Password');

    }

  });

}
}