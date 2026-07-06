import { Component } from '@angular/core';
import { CandidateHeader } from '../../modules/Candidate/candidate-header/candidate-header';
import { CandidateFooter } from '../../modules/Candidate/candidate-footer/candidate-footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-candidate-layout',
  imports: [CandidateHeader,CandidateFooter,RouterOutlet],
  templateUrl: './candidate-layout.html',
  styleUrl: './candidate-layout.css',
})
export class CandidateLayout {

}
