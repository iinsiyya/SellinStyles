import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from './pages/navbar/navbar.component'; // import navbar

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, NavbarComponent], // add RouterModule if using <router-outlet>
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent { }
