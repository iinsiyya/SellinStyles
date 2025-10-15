import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Productorder } from '../models/productorder';
import serverurl from './serverurl';
@Injectable({
  providedIn: 'root'
})
export class ProductorderService {
  private baseUrl = "http://localhost:9001/api/productorder";

  constructor(private http: HttpClient) { }

  getAll(): Observable<Productorder[]> {
    return this.http.get<Productorder[]>(serverurl + '/productorder');
  }

  addpop(e: Productorder): Observable<Productorder> {
    return this.http.post<Productorder>(serverurl + '/productorder', e);
  }

  del(oid: any): Observable<any> {
    return this.http.delete(serverurl + '/productorder/' + oid);
  }

  update(oid: any, pop: Productorder): Observable<Productorder> {
    return this.http.put<Productorder>(serverurl + '/productorder/' + oid, pop);
  }

  search(oid: any): Observable<Productorder> {
    return this.http.get<Productorder>(serverurl + '/productorder/' + oid);
  }

  getById(oid: any): Observable<Productorder> {
    return this.http.get<Productorder>(serverurl + '/productorder/' + oid);
  }
}