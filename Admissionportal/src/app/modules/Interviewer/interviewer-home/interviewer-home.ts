import { Component } from '@angular/core';
import { AppService } from '../../../Service/app-service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-interviewer-home',
  imports: [CommonModule,FormsModule,ReactiveFormsModule],
  templateUrl: './interviewer-home.html',
  styleUrl: './interviewer-home.css',
})
export class InterviewerHome {


  applicationData: any[] = [];

  constructor(private service: AppService) {}

  ngOnInit(): void {

    this.loadApplications();

  }
   loadApplications() {

    this.service.getApplications().subscribe((res: any) => {

      this.applicationData = res;

    });

  }
  updateStatus(id: number, status: string) {

  this.service.updateApplicationStatus(id, status)
    .subscribe(() => {

      alert("Status Updated");

      this.loadApplications();

    });

}
saveInterview(item: any) {

  this.service.updateApplication(item).subscribe(() => {

    alert("Interview Updated Successfully");

    this.loadApplications();

  });

}
}
