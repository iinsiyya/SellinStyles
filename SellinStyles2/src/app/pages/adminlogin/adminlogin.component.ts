import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Adminlogin } from '../../models/adminlogin';
import { AdminloginService } from '../../services/adminlogin.service';

@Component({
  selector: 'app-admin-login',
  standalone:true,
    imports: [FormsModule, CommonModule],
  templateUrl: './adminlogin.component.html',
  styleUrl: './adminlogin.component.css',
})
export class AdminLoginComponent {

  adm: Adminlogin = new Adminlogin()

  constructor(private ad:AdminloginService,private router:Router)
  {}
  /*
  login = { email: '', password: '' };
  submitted = false;
*/
  onSubmit() {
    this.ad.login(this.adm.aemailid, this.adm.password).subscribe(data => {
      if (data.length > 0) {
        alert("Login Successful");

        // ✅ Clear any existing user session
        localStorage.removeItem("emailid");

        // ✅ Set admin session
        localStorage.setItem("aemailid", this.adm.aemailid);

        // ✅ Navigate to admin dashboard (optional but recommended)
        this.router.navigate(["/admindashboard"]);
      } else {
        alert("Invalid password");
      }
    });
  }

    /*this.submitted = true;
    console.log(this.login);*/

    
  }

