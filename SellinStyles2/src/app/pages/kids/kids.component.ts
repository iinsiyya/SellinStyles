import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-kids',
  standalone: true,
  imports: [RouterModule],
  template: `<h2>Kids Page</h2>
  <a [routerLink]="'/register'" class="btn btn-primary">Go to Register</a>`,
})
export class KidsComponent { }
