import { Component } from '@angular/core';
import { InterviewerHeader } from '../../modules/Interviewer/interviewer-header/interviewer-header';
import { InterviewerFooter } from '../../modules/Interviewer/interviewer-footer/interviewer-footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-interviewer-layout',
  imports: [InterviewerHeader,InterviewerFooter,RouterOutlet],
  templateUrl: './interviewer-layout.html',
  styleUrl: './interviewer-layout.css',
})
export class InterviewerLayout {

}
