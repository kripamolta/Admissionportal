import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-principalheader',
  imports: [RouterLink],
  templateUrl: './principalheader.html',
  styleUrl: './principalheader.css',
})
export class Principalheader {
logout() {
  console.log('Logged out');
  // later: clear token, redirect to login
}
}
