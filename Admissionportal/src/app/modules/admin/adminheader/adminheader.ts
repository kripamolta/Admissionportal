import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-adminheader',
  imports: [RouterLink],
  templateUrl: './adminheader.html',
  styleUrl: './adminheader.css',
})
export class Adminheader {
logout() {
  console.log('Logged out');
  // later: clear token, redirect to login
}
}
