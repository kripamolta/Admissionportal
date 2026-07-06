import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AppService } from '../../../Service/app-service';

@Component({
  selector: 'app-apply',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './apply.html',
  styleUrl: './apply.css',
})
export class Apply {


  studentForm!: FormGroup;

  studentsData: any[] = [];

  constructor(
    private fb: FormBuilder,
    private service: AppService
  ) {

    this.studentForm = this.fb.group({

      // Candidate fields

      firstName: [''],
      middleName: [''],
      lastName: [''],
      gender: [''],
      dob: [''],

      // Login fields

      emailId: [''],
      password: [''],
      role: ['']

    });

  }

  

 
  onSubmit() {

    console.log(this.studentForm.value);

    this.service.signup(this.studentForm.value)
      .subscribe({

        next: (res: any) => {

          console.log(res);

          alert("Signup Successful");

          this.studentForm.reset();

        },

        error: (err) => {

          console.log(err);

          alert("Signup Failed");

        }

  });

}
}
