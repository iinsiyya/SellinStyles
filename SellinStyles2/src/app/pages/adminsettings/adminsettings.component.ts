import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-adminsettings',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './adminsettings.component.html',
  styleUrls: ['./adminsettings.component.css']
})
export class AdminSettingsComponent {
  settingsForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.settingsForm = this.fb.group({
      shopName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      contact: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
      address: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  updateSettings() {
    if (this.settingsForm.valid) {
      console.log('Shop Info Updated:', this.settingsForm.value);
      alert('Shop information updated successfully!');
      // You can send this data to your backend API
    } else {
      alert('Please fill all required fields correctly.');
    }
  }
}
