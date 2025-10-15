// src/app/pages/contact/contact.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']   

})
export class ContactComponent {
  contact = { name: '', email: '', message: '' };
  submitted = false;

  onSubmit() {
    this.submitted = true;
    console.log(this.contact);
  }
}
