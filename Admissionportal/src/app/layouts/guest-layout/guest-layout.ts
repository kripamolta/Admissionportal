import { Component } from '@angular/core';
import { GuestHeader } from '../../modules/guest/guest-header/guest-header';
import { GuestFooter } from '../../modules/guest/guest-footer/guest-footer';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-guest-layout',
  imports: [GuestHeader,GuestFooter,RouterOutlet],
  templateUrl: './guest-layout.html',
  styleUrl: './guest-layout.css',
})
export class GuestLayout {

}
