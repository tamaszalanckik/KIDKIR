import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Role } from '../models/enums/role';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:1234/api';
  public session = signal<string>("")

  constructor(private http: HttpClient, private router: Router) {}

  login(emailOrName: string, password: string): Observable<HttpResponse<any>> {
    return this.http.post<HttpResponse<any>>(`${this.baseUrl}/auth/login`, { identifier:emailOrName, password },{observe:"response",withCredentials:true});
  }

  register(username: string, email: string, password: string, confirmPassword:string, role:Role): Observable<HttpResponse<any>> {
    return this.http.post<HttpResponse<any>>(`${this.baseUrl}/auth/register`, { username, email, password , confirmPassword, role},{observe:"response",withCredentials:true});
  }

  logout():Observable<HttpResponse<any>>{
    const temp:string = this.session()
    const headers = new HttpHeaders().set('session', temp);
    console.log(temp)
    return this.http.post<HttpResponse<any>>(`${this.baseUrl}/auth/logout`,{},{headers,observe: 'response',withCredentials:true});
  }
}