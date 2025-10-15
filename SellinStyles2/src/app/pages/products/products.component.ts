import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './products.component.html',
    styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

    p: any = {
        oid: 1,
        pname: '',
        dname: '',
        price: '0',
        pimg: 'assets/default.png',
        category: '',
        cname: '',
        size: '',
        gender: ''
    };

    oid: number = 1;
    loading: boolean = true;
    error: boolean = false;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private ps: ProductService
    ) { }

    ngOnInit(): void {
        // Subscribe to route parameters
        this.route.paramMap.subscribe(params => {
            const oidParam = params.get('oid');
            if (!oidParam) {
                alert('Invalid product ID');
                this.router.navigate(['/items']);
                return;
            }

            this.oid = Number(oidParam);

            // Fetch product
            this.ps.search(this.oid).subscribe({
                next: (data: any) => {
                    if (data) {
                        this.p = Array.isArray(data) ? data[0] : data;
                    } else {
                        this.error = true;
                    }
                    this.loading = false;
                },
                error: (err) => {
                    console.error('API error:', err);
                    this.error = true;
                    this.loading = false;
                }
            });
        });
    }

    addToCart() {
        // Save product to localStorage or cart service if needed
        localStorage.setItem('cartProduct', JSON.stringify(this.p));
        this.router.navigate(['/cart']);
    }

    buyNow() {
        // Navigate to payment page with product ID
        this.router.navigate(['/payment', this.p?.oid]);
    }
}
