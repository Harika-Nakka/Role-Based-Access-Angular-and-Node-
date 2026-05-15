import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  checkEmail(email: string) {
    return this.http.get<{ exists: boolean }>(
      `${this.apiUrl}/check-email/${email}`
    );
  }

  checkMobile(mobile: string) {
    return this.http.get<{ exists: boolean }>(
      `${this.apiUrl}/check-mobile/${mobile}`
    );
  }

  register(data: any) {
    return this.http.post(`${this.apiUrl}/register`, data);
  }

  login(data: any) {
    return this.http.post<any>(`${this.apiUrl}/login`, data);
  }

 getRole(): 'ADMIN' | 'USER' | null {
  return localStorage.getItem('role') as any;
}

isAdmin(): boolean {
  return this.getRole() === 'ADMIN';
}

isUser(): boolean {
  return this.getRole() === 'USER';
}
  
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
  }


}