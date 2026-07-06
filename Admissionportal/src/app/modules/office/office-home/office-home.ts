import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AppService } from '../../../Service/app-service';


@Component({
  selector: 'app-office-home',
  imports: [CommonModule,ReactiveFormsModule,FormsModule],
  templateUrl: './office-home.html',
  styleUrl: './office-home.css',
})
export class OfficeHome {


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
          x.status === 'Accepted' ||
          x.status === 'Admitted'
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
