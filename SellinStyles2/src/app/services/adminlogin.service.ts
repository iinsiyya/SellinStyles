import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Adminlogin } from '../models/adminlogin';
import serverurl from './serverurl';

@Injectable({
  providedIn: 'root'
})
export class AdminloginService {

  constructor(private http: HttpClient) { }

  getAll(): Observable<Adminlogin[]> {
    return this.http.get<Adminlogin[]>(serverurl + "/adminlogin");
  }

  add(ad: Adminlogin): Observable<Adminlogin> {
    return this.http.post<Adminlogin>(serverurl + "/adminlogin", ad);
  }

  delete(aid: any): Observable<any> {
    return this.http.delete(serverurl + "/adminlogin/" + aid);
  }

  update(aid: any, ad: Adminlogin): Observable<Adminlogin> {
    return this.http.put<Adminlogin>(serverurl + "/adminlogin/" + aid, ad);
  }


  login(em: any, ps: any): Observable<Adminlogin[]> {
    return this.http.get<Adminlogin[]>(serverurl + "/adminlogin/" + em + "/"+ps);
  }

  // ✅ Login method matching Spring Boot controller
  findByAemailidAndPassword(aemailid: string, password: string): Observable<Adminlogin[]> {
    return this.http.get<Adminlogin[]>(`${serverurl}/adminlogin/${aemailid}/${password}`);
  }
}
