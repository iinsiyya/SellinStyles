import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-accessories',
  standalone: true,
  imports: [RouterModule],
  template: `<h2>Accessories Page</h2>
  <a [routerLink]="'/register'" class="btn btn-primary">Go to Register</a>`,
})
export class AccessoriesComponent { }
