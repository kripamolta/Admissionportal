import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AppService } from '../../../Service/app-service';

@Component({
  selector: 'app-applicationstatus',
  imports: [CommonModule,ReactiveFormsModule,FormsModule],
  templateUrl: './applicationstatus.html',
  styleUrl: './applicationstatus.css',
})
export class Applicationstatus {


   applicationData: any[] = [];

  constructor(private service: AppService) {}

  ngOnInit(): void {

    this.loadApplications();

  }

loadApplications() {

  this.service.getApplications()
    .subscribe((res: any) => {

      this.applicationData = res.filter(
        (x: any) =>
          x.marks !== null &&
          x.marks !== undefined &&
          x.marks !== ''
      );

    });

}
  saveFinalStatus(item: any) {

  this.service.updateApplication(item)
    .subscribe(() => {

      alert("Final Status Updated");

      this.loadApplications();

    });

}
}
