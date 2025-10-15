import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product';

@Component({
  selector: 'app-productorder',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './productorder.component.html',
  styleUrls: ['./productorder.component.css']
})
export class ProductorderComponent implements OnInit {

  pro: Product = new Product();
  productList: Product[] = [];

  constructor(private ps: ProductService, private router: Router) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  // ✅ Add product
  onSubmit() {
    this.ps.addpro(this.pro).subscribe((data) => {
      if (data != null) {
        alert('Product added successfully!');
        this.loadProducts();
      }
    });
  }


  deleteproduct(pid: any) {
    this.ps.del(pid).subscribe(data => {
      alert("Product deleted")
      this.loadProducts()
    })
  }

  loadProducts() {
    this.ps.getAll().subscribe(data => {
      if (data.length > 0) {
        this.productList= data
      }
    })
  }

  updateproduct(oid: any) {
    this.router.navigate(["/updateproduct", oid])
  }

/*
  // ✅ Delete product
  deleteproduct(oid: number) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.ps.del(oid).subscribe(
        () => {
          alert('Product deleted successfully!');
          this.loadProducts();
        },
        (error) => {
          console.error('Error deleting product:', error);
          alert('Error deleting product!');
        }
      );
    }
  }

  // ✅ Fetch all products
  loadProducts() {
    this.ps.getAll().subscribe(
      (data) => {
        this.productList = data;
      },
      (error) => {
        console.error('Error fetching products:', error);
      }
    );
  }

  // ✅ Edit product (navigate to product page)
  updateproduct(oid: number) {
    this.router.navigate(['/product', oid]);
  }
}



  /*loadProducts(): void {
    this.ps.getAll().subscribe(
      (data: Product[]) => {
        this.productList = data;
        console.log('Products fetched:', this.productList);
      },
      (error) => {
        console.error('Error loading products:', error);
      }
    );
  }
/*
  // Navigate to the existing Product page with prefilled details
  editProduct(oid: any): void {
    // assuming Product page route is /product/:id
    this.router.navigate(['/product', oid]);
  }

  deleteProduct(oid: any): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.ps.del(oid).subscribe(
        () => {
          alert('Product deleted successfully!');
          this.loadProducts(); // reload table
        },
        (error) => {
          console.error('Error deleting product:', error);
        }
      );
    }
  }*/

}
