import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Product } from '../models/product';
import { ProductService } from '../services/product.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-updateproduct',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './updateproduct.component.html',
  styleUrl: './updateproduct.component.css'
})
export class UpdateproductComponent {

  pro: Product = new Product()
  constructor(private route: ActivatedRoute, private ps: ProductService, private router: Router) {
    this.pro.oid = route.snapshot.params["oid"]
  }

  ngOnInit(): void {

    this.ps.search(this.pro.oid).subscribe(data => {
      if (data != null) {
        this.pro = data
      }
    })
  }

  submitdata() {

    this.ps.update(this.pro.oid, this.pro).subscribe(data => {
      if (data != null) {
        alert("Product updated successfully")
        this.router.navigate(["/"])
      }
    })
  }

}
