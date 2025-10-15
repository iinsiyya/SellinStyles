import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterService } from '../../services/register.service';
import { Register } from '../../models/register';

@Component({
  selector: 'app-registeredusers',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './registeredusers.component.html',
  styleUrls: ['./registeredusers.component.css']
})
export class RegisteredUsersComponent implements OnInit {

  users: Register[] = []; // array to hold all registered users

  constructor(private rs: RegisterService) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.rs.getallemps().subscribe(
      (data: Register[]) => {
        if (data && data.length > 0) {
          this.users = data;
        } else {
          this.users = [];
        }
      },
      (error) => {
        console.error('Error fetching registered users:', error);
      }
    );
  }
}