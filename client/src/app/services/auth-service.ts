import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Role } from '../models/enums/role';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private baseUrl = 'http://localhost:1234/api';

  constructor(private http: HttpClient, private router: Router) {}

  login(emailOrName: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, { emailOrName, password });
  }

  register(username: string, email: string, password: string, confirmPassword:string, role:Role): Observable<void> {
    console.log("itt vagyok")
    return this.http.post<void>(`${this.baseUrl}/auth/register`, { username, email, password , confirmPassword, role});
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