import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cart } from '../models/cart';
import serverurl from './serverurl';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(private http: HttpClient) { }

  getAll(): Observable<Cart[]> {
    return this.http.get<Cart[]>(serverurl +"/cart");
  }

  addToCart(cart: Cart): Observable<Cart> {
    return this.http.post<Cart>(`${serverurl}/cart`, cart);
  }

  update(cid: number, cart: Cart): Observable<Cart> {
    return this.http.put<Cart>(`${serverurl}/cart/${cid}`, cart);
  }

  delete(cid: number): Observable<any> {
    return this.http.delete(`${serverurl}/cart/${cid}`);
  }

  findByEmailid(emailid: string): Observable<Cart[]> {
    return this.http.get<Cart[]>(`${serverurl}/cart/${emailid}`);
  }
}