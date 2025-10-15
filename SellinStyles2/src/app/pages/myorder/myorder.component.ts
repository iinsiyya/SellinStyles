import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyorderService } from '../../services/myorder.service';
import { Myorder } from '../../models/myorder';

@Component({
  selector: 'app-myorder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './myorder.component.html',
  styleUrls: ['./myorder.component.css']
})
export class MyorderComponent implements OnInit {

  myorder: Myorder[] = [];
  userId: any;

  constructor(private MyorderService: MyorderService) { }

  ngOnInit(): void {
    this.userId = localStorage.getItem('userid'); // get logged-in userId
    this.loadOrders();
  }

  loadOrders(): void {
    this.MyorderService.getOrdersByUser(this.userId).subscribe({
      next: (data) => this.myorder = data,
      error: (err) => console.error('Error loading orders:', err)
    });
  }
}