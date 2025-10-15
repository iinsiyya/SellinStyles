import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {

  p: Product = new Product();
  editMode: boolean = false;

  constructor(
    private ps: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    const oid = this.route.snapshot.paramMap.get('oid');
    if (oid) {
      this.editMode = true;
      this.ps.search(+oid).subscribe({
        next: (data) => {
          if (data) {
            this.p = data;
          } else {
            alert('Product not found!');
            this.router.navigate(['/items']);
          }
        },
        error: (err) => {
          console.error(err);
          alert('Error fetching product');
        }
      });
    }
  }
  onSubmit() {
    // Validate product image
    if (!this.p.pimg || this.p.pimg.trim() === '') {
      alert('Product image cannot be empty!');
      return;
    }

    if (this.editMode) {
      // Update existing product
      this.ps.update(this.p.oid, this.p).subscribe({
        next: () => {
          alert('Product Updated Successfully!');
          this.router.navigate(['/items']);
        },
        error: (err) => {
          console.error(err);
          alert('Error updating product. Check console for details.');
        }
      });
    } else {
      // Add new product
      this.ps.addpro(this.p).subscribe({
        next: () => {
          alert('Product Added Successfully!');
          this.p = new Product(); // reset form
          this.router.navigate(['/items']);
        },
        error: (err) => {
          console.error(err);
          alert('Error adding product. Check console for details.');
        }
      });
    }
  }
}