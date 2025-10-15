import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent { 

  Payment = { address: '', pincode: '' };
  submitted = false;

  onSubmit() {
    this.submitted = true;
    console.log(this.Payment);
  }
}