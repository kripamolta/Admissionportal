import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AppService {
  

   constructor(private http: HttpClient) { }

  getCourses() {
    return this.http.get("https://localhost:7102/api/Course/all");
  }

  addCourse(data: any) {
    return this.http.post("https://localhost:7102/api/Course", data);
  }



  updateCourse(data: any) {
    return this.http.put("https://localhost:7102/api/Course" + "/" + data.courseId, data);
  }

  deleteCourse(id: number) {
    return this.http.delete("https://localhost:7102/api/Course" + "/" + id);
  }


  getInterviewers() {
    return this.http.get("https://localhost:7102/api/Interviews/all");
  }

  addInterviewer(data: any) {
    return this.http.post("https://localhost:7102/api/Interviews", data);
  }

  updateInterviewer(data: any) {
    return this.http.put("https://localhost:7102/api/Interviews/" + data.interviewerId, data);
  }

  deleteInterviewer(id: number) {
    return this.http.delete("https://localhost:7102/api/Interviews/" + id);
  }

    addStudent(data: any) {
    return this.http.post("https://localhost:7102/api/Candidate", data);
  }
  getCandidateById(id: any) {
  return this.http.get("https://localhost:7102/api/Candidate/" + id);
}


signup(data: any) {
  return this.http.post(
    'https://localhost:7102/api/Signup',
    data
  );
}
// ================= COURSE APPLY =================

  getApplications() {
    return this.http.get("https://localhost:7102/api/Application/all");
  }

  addApplication(data: any) {
    return this.http.post("https://localhost:7102/api/Application", data);
  }

  updateApplication(data: any) {
    return this.http.put(
      "https://localhost:7102/api/Application/" + data.applicationId,
      data
    );
  }
  updateApplicationStatus(id: number, status: string) {

  return this.http.put(
    'https://localhost:7102/api/Application/status/' + id,
    { status: status }
  );

}

  deleteApplication(id: number) {
    return this.http.delete(
      "https://localhost:7102/api/Application/" + id
    );
  }






  login(data: any) {
  return this.http.post('https://localhost:7102/api/Login', data);
}

}
