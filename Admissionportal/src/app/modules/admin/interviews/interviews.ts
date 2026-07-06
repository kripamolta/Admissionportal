import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AppService } from '../../../Service/app-service';

@Component({
  selector: 'app-interviews',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './interviews.html',
  styleUrl: './interviews.css',
})
export class Interviews {

  interviewerForm!: FormGroup;



   interviewersData: any[] = [];

  editMode = false;

  constructor(private fb: FormBuilder, private service: AppService) {

    this.interviewerForm = this.fb.group({
      interviewerId: [''],
      loginId: [''],
      name: [''],
      contactNumber: [''],
      remarks: [''],
      createdDate: [''],
      status: [true]


    });

  }

  ngOnInit(): void {
    this.loadInterviewers();
  }

  loadInterviewers() {

    this.service.getInterviewers().subscribe((res: any) => {
      this. interviewersData = res;
    });

  }
 onSubmit() {

    if (this.editMode) {

      this.service.updateInterviewer(this.interviewerForm.value).subscribe(() => {

        alert("data Updated");

        this.loadInterviewers();
        this.interviewerForm.reset();
        this.editMode = false;

      });

    } else {

      // INSERT COURSE (do not send courseid)

      // const data = {
      //   coursename: this.courseForm.value.courseName,
      //   coursedescription: this.courseForm.value.courseDescription
      // };

     const data = {

  name: this.interviewerForm.value.name,
  contactNumber: this.interviewerForm.value.contactNumber,
  remarks: this.interviewerForm.value.remarks

};

this.service.addInterviewer(data).subscribe(() => {

  alert("data Inserted Successfully");

  this.loadInterviewers();

  this.interviewerForm.reset();

});

    }

  }

  editCourse(data: any) {

    this.editMode = true;

    this.interviewerForm.patchValue({

          interviewerId: data.interviewerId,
      loginId: data.loginId,
      name: data.name,
      contactNumber: data.contactNumber,
      remarks: data.remarks,
      createdDate: data.createdDate,
      status: data.status
    });

  }




  deleteCourse(id: number) {

    if (confirm("Are you sure to delete?")) {

      this.service.deleteInterviewer(id).subscribe(() => {

        alert("data Deleted");

        this.loadInterviewers();

      });

    }
  }


}
