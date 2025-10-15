import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-men',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './men.component.html',
  styleUrls: ['./men.component.css']
})
export class MenComponent {
  // Product list
  items = [
    { name: 'Beige Shirt', price: 899, category: 'Shirt', size: 'M', img: 'assets/mens/mens1.jpeg', link: '/register' },
    { name: 'Brown Hoodie', price: 1499, category: 'Hoodie', size: 'L', img: 'assets/mens/mens2.jpeg', link: '/register' },
    { name: 'Classic Jacket', price: 2299, category: 'Jacket', size: 'XL', img: 'assets/mens/mens3.jpeg', link: '/register' },
    { name: 'Casual Tee', price: 699, category: 'T-Shirt', size: 'S', img: 'assets/mens/mens4.jpeg', link: '/register' },
    { name: 'Formal Shirt', price: 1199, category: 'Shirt', size: 'M', img: 'assets/mens/mens5.jpeg', link: '/register' },
    { name: 'Beige Sweatshirt', price: 999, category: 'Sweatshirt', size: 'L', img: 'assets/mens/mens6.jpeg', link: '/register' },
  ];

  // Filter options
  categories = ['Shirt', 'T-Shirt', 'Hoodie', 'Jacket', 'Sweatshirt'];
  sizes = ['S', 'M', 'L', 'XL'];

  // Selected filters
  selectedCategory = '';
  selectedSize = '';
  selectedPrice = '';
  sortBy = '';

  // Filtered products
  filteredItems = [...this.items];

  // Sidebar visibility for mobile
  showFilters = false;

  // Toggle sidebar
  toggleFilters() {
    this.showFilters = !this.showFilters;
  }

  // Detect if screen is mobile (< lg)
  isMobile(): boolean {
    return window.innerWidth < 992;
  }

  // Apply all filters
  applyFilters() {
    this.filteredItems = this.items.filter(item => {
      const matchCategory = this.selectedCategory ? item.category === this.selectedCategory : true;
      const matchSize = this.selectedSize ? item.size === this.selectedSize : true;

      let matchPrice = true;
      if (this.selectedPrice) {
        const [min, max] = this.selectedPrice.split('-').map(Number);
        matchPrice = item.price >= min && item.price <= max;
      }

      return matchCategory && matchSize && matchPrice;
    });

    if (this.sortBy === 'low-high') {
      this.filteredItems.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'high-low') {
      this.filteredItems.sort((a, b) => b.price - a.price);
    }
  }

  // Reset all filters
  resetFilters() {
    this.selectedCategory = '';
    this.selectedSize = '';
    this.selectedPrice = '';
    this.sortBy = '';
    this.filteredItems = [...this.items];
  }
}
