import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from '../models/payment';
import serverurl from './serverurl';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  constructor(private http: HttpClient) { }

  getAllpmp(): Observable<Payment[]> {
    return this.http.get<Payment[]>(serverurl + '/payment');
  }

  addpmp(pm: Payment): Observable<Payment> {
    return this.http.post<Payment>(serverurl + '/payment', pm);
  }

  update(pid: number, pm: Payment): Observable<Payment> {
    return this.http.put<Payment>(serverurl + '/payment/'+ pid, pm);
  }

  del(pid: number): Observable<any> {
    return this.http.delete(serverurl + '/payment/' +pid);
  }

  search(pid: number): Observable<Payment> {
    return this.http.get<Payment>(serverurl + '/payment/' + pid);
  }

  findByEmailidAndPassword(emailid: string, password: string): Observable<Payment[]> {
    return this.http.get<Payment[]>(`${serverurl}/Payment/${emailid}/${password}`);
  }
}