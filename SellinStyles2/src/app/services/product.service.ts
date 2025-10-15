import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import serverurl from './serverurl';
import { Register } from '../models/register';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(serverurl + '/product');
  }

  addpro(e: Product): Observable<Product> {
    return this.http.post<Product>(serverurl + '/product', e);
  }

  update(oid: any, app: Product): Observable<Product> {
    return this.http.put<Product>(serverurl + '/product/'+oid, app);
  }
  del(oid: any): Observable<any> {
    return this.http.delete(serverurl + '/product/', oid);
  }


  search(oid: any): Observable<Product> {
    return this.http.get<Product>(serverurl + '/product/'+ oid);
  }

  findAllByCategory(category: any): Observable<Product[]> {
    return this.http.get<Product[]>(serverurl + '/product/' + category);

  }
}