import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AppConfigData } from '../../app.config';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
    styleUrls: ['./home.component.css'],
  imports: [CommonModule,RouterModule]
  
})
export class HomeComponent { 
  categories = AppConfigData.categories;

}
