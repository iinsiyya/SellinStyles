import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Register } from '../../models/register';
import { RegisterService } from '../../services/register.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule,RouterModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  reg: Register = new Register();   // ✅ initialize object

  constructor(private rs: RegisterService,private router: Router) { }

  submitdata() {
    this.rs.addem(this.reg).subscribe(data => {
      if (data != null)
        alert("Registration is successful")
      localStorage.setItem('emailid', this.reg.emailid);


      this.router.navigate(['']);
    })
  }
/*
  submitdata() {
    if (!this.reg.username || !this.reg.emailid || !this.reg.password) {
      alert("Please fill all required fields!");
      return;
    }

    this.rs.addem(this.reg).subscribe({
      next: (data) => {
        alert('✅ Registration Successful!');
        console.log('Registered user:', data);
        this.reg = new Register(); // ✅ reset form
      },
      error: (err) => {
        console.error('Registration error:', err);
        alert('❌ Registration failed! Please try again.');
      }
    });
  }*/
}
