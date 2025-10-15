import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user: any = {}; // will hold "logged-in" user info

  constructor() { }

  ngOnInit(): void {
    // Temporary mock user (simulate a logged-in user)
    this.user = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john@example.com',
      contactNo: '+91-99999 99999'
    };
  }
}
