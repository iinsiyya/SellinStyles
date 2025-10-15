import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterLink, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit {
  userType: string = 'guest'; // 'guest' | 'user' | 'admin'

  constructor(private router: Router) { }

  ngOnInit(): void {
    // Reacts to every route change
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.checkUserType();
      }
    });

    // Also check immediately on load
    this.checkUserType();
  }

  checkUserType() {
    const userEmail = localStorage.getItem('emailid');
    const adminEmail = localStorage.getItem('aemailid');

    console.log('--- DEBUG LOCALSTORAGE ---');
    console.log('emailid:', userEmail);
    console.log('aemailid:', adminEmail);

    if (adminEmail) {
      this.userType = 'admin';
    } else if (userEmail) {
      this.userType = 'user';
    } else {
      this.userType = 'guest';
    }

    console.log('userType selected:', this.userType);
  }


  logout() {
    localStorage.removeItem('emailid');
    this.userType = 'guest';
    this.router.navigate(['/login']);
  }

  alogout() {
    localStorage.removeItem('aemailid');
    this.userType = 'admin';
    this.router.navigate(['/adminlogin']);
  }

}
