import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';
import { Router } from '@angular/router';

@Component({
  selector: 'app-items',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './items.component.html',
  styleUrls: ['./items.component.css']
})
export class ItemsComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  email = localStorage.getItem('emailid');

  // Filter variables
  categories: string[] = [];
  subcategories: string[] = [];
  selectedCategory = '';
  selectedSubcategory = '';
  selectedSize = '';
  descriptionFilter = '';
  sizes = ['XS', 'S', 'M', 'L', 'XL'];

  // Mobile filter toggle
  showFilters = false;

  constructor(private ps: ProductService, private router: Router) { }

  ngOnInit(): void {
    this.ps.getAll().subscribe(
      data => {
        this.products = data;
        this.filteredProducts = [...this.products];

        // Populate unique categories from products
        const uniqueCategories = new Set(
          this.products.map(p => p.category?.trim())
        );
        this.categories = Array.from(uniqueCategories).filter(Boolean);
      },
      error => console.error('Error fetching products:', error)
    );
  }

  

  viewDetails(product: any): void {
    if (!product || product.oid === undefined || product.oid === null) {
      alert('Invalid product ID.');
      return;
    }

    // Save the selected product to localStorage (optional, like your cart logic)
    localStorage.setItem('selectedProduct', JSON.stringify(product));

    // Navigate to the product details page
    this.router.navigate(['/products', product.oid]);
  }

  addToCart(product: any) {
    // Get existing cart from localStorage
    const cart = JSON.parse(localStorage.getItem('cartProducts') || '[]');

    // Add the selected product
    cart.push(product);

    // Save updated cart back to localStorage
    localStorage.setItem('cartProducts', JSON.stringify(cart));

    // Navigate to cart page
    this.router.navigate(['/cart']);
  }



  // Detect mobile screen
  isMobile(): boolean {
    return window.innerWidth < 768;
  }

  // Toggle filter visibility on mobile
  toggleFilters(): void {
    this.showFilters = !this.showFilters;
  }

  // When user changes category → load subcategories dynamically
  onCategoryChange(): void {
    if (this.selectedCategory) {
      const subs = new Set(
        this.products
          .filter(p => p.category?.toLowerCase() === this.selectedCategory.toLowerCase())
          .map(p => p.cname?.trim())
      );
      this.subcategories = Array.from(subs).filter(Boolean);
    } else {
      this.subcategories = [];
    }

    this.selectedSubcategory = '';
    this.applyFilters();
  }

  // Apply filters to show only matching products
  applyFilters(): void {
    this.filteredProducts = this.products.filter(p => {
      const matchCategory = this.selectedCategory
        ? p.category?.toLowerCase() === this.selectedCategory.toLowerCase()
        : true;

      const matchSubcategory = this.selectedSubcategory
        ? p.cname?.toLowerCase() === this.selectedSubcategory.toLowerCase()
        : true;

      const matchSize = this.selectedSize
        ? p.size?.toLowerCase() === this.selectedSize.toLowerCase()
        : true;

      const matchDescription = this.descriptionFilter
        ? p.dname?.toLowerCase().includes(this.descriptionFilter.toLowerCase())
        : true;

      return matchCategory && matchSubcategory && matchSize && matchDescription;
    });
  }

  // Reset filters
  resetFilters(): void {
    this.selectedCategory = '';
    this.selectedSubcategory = '';
    this.selectedSize = '';
    this.descriptionFilter = '';
    this.filteredProducts = [...this.products];
  }

  // Optional: handle window resize
  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    if (!this.isMobile()) this.showFilters = true;
  }
}
