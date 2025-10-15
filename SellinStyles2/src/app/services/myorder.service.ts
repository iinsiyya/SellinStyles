import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Myorder } from '../models/myorder'; // ✅ correct import


@Injectable({
    providedIn: 'root'
})
export class MyorderService {
    private apiUrl = 'http://localhost:9001/api/myorder';

    constructor(private http: HttpClient) { }

    placeOrder(order: Myorder): Observable<Myorder> {
        return this.http.post<Myorder>(this.apiUrl, order);
    }

    getOrdersByUser(userId: number): Observable<Myorder[]> {
        return this.http.get<Myorder[]>(`${this.apiUrl}/${userId}`);
    }
}