import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AppService } from '../../../Service/app-service';

@Component({
  selector: 'app-course-apply',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './course-apply.html',
  styleUrl: './course-apply.css',
})
export class CourseApply {



  applyForm!: FormGroup;

  applicationData: any[] = [];
coursesdata: any[] = [];
  editMode = false;

  constructor(private fb: FormBuilder, private service: AppService) {

    this.applyForm = this.fb.group({

      applicationId: [''],

      // Personal Details
      firstName: [''],
      middleName: [''],
      lastName: [''],
      gender: [''],
      dob: [''],
      email: [''],
      phone: [''],
      address: [''],
       // Academic Details
      qualification: [''],
      institution: [''],
      board: [''],
      passingYear: [''],
      percentage: [''],
      course: [''],
      skills: [''],

      createdDate: [''],
      status: [true]

    });

  }
 ngOnInit(): void {
    this.loadApplications();
      this.loadCourses();
        this.loadCandidateData();
  }

  loadCourses() {

  this.service.getCourses().subscribe((res: any) => {

    this.coursesdata = res;

  });


  
}


loadCandidateData() {

  const id = sessionStorage.getItem('candidateId');

  this.service.getCandidateById(id)
    .subscribe((res: any) => {

      console.log(res);

      this.applyForm.patchValue({

        firstName: res.firstName,
        middleName: res.middleName,
        lastName: res.lastName,
        gender: res.gender,
        dob: res.dob,
        email: res.emailId

      });

    });

}
  loadApplications() {

    this.service.getApplications().subscribe((res: any) => {

      this.applicationData = res;

    });

  }
  


  onSubmit() {

 
const candidateId = sessionStorage.getItem('candidateId');
  const data: any = {

    applicationId: this.applyForm.value.applicationId,

    candidateId: candidateId,

    phone: this.applyForm.value.phone,
    address: this.applyForm.value.address,

    qualification: this.applyForm.value.qualification,
    institution: this.applyForm.value.institution,
    board: this.applyForm.value.board,
    passingYear: this.applyForm.value.passingYear,
    percentage: this.applyForm.value.percentage,
    course: this.applyForm.value.course,
    skills: this.applyForm.value.skills,

    status: 'Applied'

  };

  if (this.editMode) {

    this.service.updateApplication(data).subscribe(() => {

      alert("Application Updated");

      this.loadApplications();

      this.applyForm.reset();

      this.editMode = false;

      this.loadCandidateData();

    });

  } else {

    delete data.applicationId;

    this.service.addApplication(data).subscribe(() => {

      alert("Application Submitted Successfully");

      this.loadApplications();

      this.applyForm.reset();

      this.loadCandidateData();

    });

  }

}
  editApplication(application: any) {

    this.editMode = true;

    this.applyForm.patchValue({

      applicationId: application.applicationId,

     
   
        phone: application.phone,
      address: application.address,

      qualification: application.qualification,
      institution: application.institution,
      board: application.board,
      passingYear: application.passingYear,
      percentage: application.percentage,
      course: application.course,
      skills: application.skills,

      createdDate: application.createdDate,
      status: application.status

    });

  }

  deleteApplication(id: number) {

    if (confirm("Are you sure to delete?")) {

      this.service.deleteApplication(id).subscribe(() => {

        alert("Application Deleted");
         this.loadApplications();

      });

    }

  }
}
