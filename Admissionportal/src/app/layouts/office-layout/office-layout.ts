import { Component } from '@angular/core';
import { OfficeHeader } from '../../modules/office/office-header/office-header';
import { OfficeFooter } from '../../modules/office/office-footer/office-footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-office-layout',
  imports: [OfficeHeader,OfficeFooter,RouterOutlet],
  templateUrl: './office-layout.html',
  styleUrl: './office-layout.css',
})
export class OfficeLayout {

}
