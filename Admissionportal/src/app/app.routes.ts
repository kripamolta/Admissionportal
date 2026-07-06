import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { GuestLayout } from './layouts/guest-layout/guest-layout';
import { Landing } from './modules/guest/landing/landing';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Adminhome } from './modules/admin/adminhome/adminhome';
import { Login } from './modules/guest/login/login';
import { CourseRegister } from './modules/admin/course-register/course-register';
import { Interviews } from './modules/admin/interviews/interviews';
import { Apply } from './modules/guest/apply/apply';
import { InterviewerLayout } from './layouts/interviewer-layout/interviewer-layout';
import { InterviewerHome } from './modules/Interviewer/interviewer-home/interviewer-home';
import { CandidateLayout } from './layouts/candidate-layout/candidate-layout';
import { CandidateHome } from './modules/Candidate/candidate-home/candidate-home';
import { CourseApply } from './modules/Candidate/course-apply/course-apply';
import { Applicationstatus } from './modules/principal/applicationstatus/applicationstatus';
import { PrincipalLayout } from './layouts/principal-layout/principal-layout';
import { OfficeLayout } from './layouts/office-layout/office-layout';
import { OfficeHome } from './modules/office/office-home/office-home';

export const routes: Routes = [

   

    // Guest (Public)
    {
        path: '',
        component: GuestLayout,
        children: [
            { path: '', component: Landing },

            {
                path:'login',component:Login
            },
            {
                path:'apply',component:Apply
            }
        ]
    },

    // Admin
    {
        path: 'admin',
        component: AdminLayout,
        children: [
            { path: 'dashboard', component: Adminhome },
             { path: 'CourseRegister', component: CourseRegister },
            // { path: 'students', component: StudentsComponent },
            { path: 'interviews', component: Interviews }
        ]
    },




     // Interviewer
  {
    path: 'interviewer',
    component: InterviewerLayout,
    children: [
      { path: 'dashboard', component: InterviewerHome }
    ]
  },



      // principal
  {
    path: 'principal',
    component: PrincipalLayout,
    children: [
      
         { path: 'applicationstatus', component: Applicationstatus }
    ]
  },

     // office
  {
    path: 'office',
    component: OfficeLayout,
     children: [
      
          { path: 'office-home', component:OfficeHome }
     ]
  },
   // Candidate
  {
    path: 'candidate',
    component: CandidateLayout,
    children: [

      { path: 'dashboard', component: CandidateHome },

      { path: 'apply', component: CourseApply }

    ]
  },
    // fallback
    {
        path: '**',
        redirectTo: ''
    }

    
];
