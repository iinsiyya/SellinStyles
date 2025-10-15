import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admindashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admindashboard.component.html',
  styleUrls: ['./admindashboard.component.css']
})
export class AdminDashboardComponent {
  totalProducts = 120;
  totalOrders = 85;
  totalUsers = 45;
  links = [
    { name: 'Manage Products', path: '/product' },
    { name: 'Manage Orders', path: '/productorder' },
    { name: 'Registered Users', path: '/registeredusers' },
    { name: 'Admin Settings', path: '/adminsettings' },
  ];

  orders = [
    { id: 101, user: 'Ziya', product: 'Beige Shirt', status: 'Delivered', date: '2025-10-10' },
    { id: 102, user: 'Insiyya', product: 'Brown Hoodie', status: 'Pending', date: '2025-10-09' },
    { id: 103, user: 'Insiyya b', product: 'Classic Jacket', status: 'Shipped', date: '2025-10-08' },
  ];

  sidebarOpen = true;

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
