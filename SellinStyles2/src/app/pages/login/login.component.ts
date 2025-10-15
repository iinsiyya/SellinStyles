import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Register } from '../../models/register';
import { RegisterService } from '../../services/register.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',  
  styleUrl:'./login.component.css'  

})
export class LoginComponent {

  reg:Register=new Register()

  constructor(private rs:RegisterService,private router:Router)
  {}
  /*
  login = { email: '', password: '' };
  submitted = false;
*/
  onSubmit() {
    this.rs.login(this.reg.emailid, this.reg.password).subscribe(data => {
      if (data.length > 0) {
        alert("Login Successful");

        // 🔥 Force-clear all old session data
        localStorage.clear();

        // ✅ Set fresh user session
        localStorage.setItem("emailid", this.reg.emailid);
        localStorage.setItem("username", data[0].username);

        this.router.navigate(['']);
      } else {
        alert("Invalid password");
      }
    });
  }

}
