import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppService } from '../../../Service/app-service';

@Component({
  selector: 'app-course-register',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './course-register.html',
  styleUrl: './course-register.css',
})
export class CourseRegister {
 courseForm!: FormGroup;



  coursesdata: any[] = [];

  editMode = false;

  constructor(private fb: FormBuilder, private service: AppService) {

    this.courseForm = this.fb.group({
       courseId: [''],
      courseName: [''],
      courseCode: [''],
      department: [''],
      courseType: [''],
      duration: [''],
      totalSeats: [0],
      fees: [0],
      eligibility: [''],
      description: [''],
      createdDate: [''],
      status: [true]



    });

  }

  ngOnInit(): void {
    this.loadCourses();
  }

  loadCourses() {

    this.service.getCourses().subscribe((res: any) => {
      this.coursesdata = res;
    });

  }
 onSubmit() {

    if (this.editMode) {

      this.service.updateCourse(this.courseForm.value).subscribe(() => {

        alert("Course Updated");

        this.loadCourses();
        this.courseForm.reset();
        this.editMode = false;

      });

    } else {

      // INSERT COURSE (do not send courseid)

      // const data = {
      //   coursename: this.courseForm.value.courseName,
      //   coursedescription: this.courseForm.value.courseDescription
      // };

     const data = { ...this.courseForm.value };

    delete data.courseId;  
      this.service.addCourse(data).subscribe(() => {

        alert("Course Inserted Successfully");

        this.loadCourses();

        this.courseForm.reset();

      });

    }

  }

  editCourse(course: any) {

    this.editMode = true;

    this.courseForm.patchValue({

       courseId: course.courseId,
      courseName: course.courseName,
      courseCode: course.courseCode,
      department: course.department,
      courseType: course.courseType,
      duration: course.duration,
      totalSeats: course.totalSeats,
      fees: course.fees,
      eligibility: course.eligibility,
      description: course.description,
      createdDate: course.createdDate,
      status: course.status
    });

  }




  deleteCourse(id: number) {

    if (confirm("Are you sure to delete?")) {

      this.service.deleteCourse(id).subscribe(() => {

        alert("Course Deleted");

        this.loadCourses();

      });

    }
  }

}
