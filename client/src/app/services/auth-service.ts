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

  login(emailOrName: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, { emailOrName, password });
  }

  register(username: string, email: string, password: string, confirmPassword:string, role:Role): Observable<HttpResponse<any>> {
    return this.http.post<HttpResponse<any>>(`${this.baseUrl}/auth/register`, { username, email, password , confirmPassword, role},{observe:"response"});
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  setToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}