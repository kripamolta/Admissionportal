import { Component } from '@angular/core';
import { Adminfooter } from '../../modules/admin/adminfooter/adminfooter';
import { RouterOutlet } from '@angular/router';
import { Adminheader } from '../../modules/admin/adminheader/adminheader';

@Component({
  selector: 'app-admin-layout',
  imports: [Adminfooter,RouterOutlet,Adminheader],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {

}
