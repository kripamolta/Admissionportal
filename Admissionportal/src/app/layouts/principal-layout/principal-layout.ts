import { Component } from '@angular/core';
import { Principalheader } from '../../modules/principal/principalheader/principalheader';
import { Principalfooter } from '../../modules/principal/principalfooter/principalfooter';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-principal-layout',
  imports: [Principalheader,Principalfooter,RouterOutlet],
  templateUrl: './principal-layout.html',
  styleUrl: './principal-layout.css',
})
export class PrincipalLayout {

}
