import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:3000'; // backend URL

  constructor(private http: HttpClient) {}

  //  GET all users (Admin only)
  getUsers() {
    return this.http.get<any[]>(`${this.apiUrl}/users`);
  }

  // ADD new user (Admin only)
  addUser(userData: any) {
    return this.http.post(`${this.apiUrl}/users`, userData);
  }

  // UPDATE user role (Admin only)
  updateRole(userId: number, role: string) {
    return this.http.put(
      `${this.apiUrl}/users/${userId}/role`,
      { role }
    );
  }

  // DELETE user (Admin only)
  deleteUser(userId: number) {
  return this.http.delete(
    `${this.apiUrl}/users/${userId}`
  );
}

// GET user by ID (Admin only)
getUserById(id: number) {
  return this.http.get<any>(`${this.apiUrl}/users/${id}`);
}

// UPDATE user details (Admin only)
updateUser(id: number, data: any) {
  return this.http.put(`${this.apiUrl}/users/${id}`, data);
}

// GET logged-in user's profile
getMyProfile() {
  return this.http.get<any>(`${this.apiUrl}/users/me`);
}

// UPDATE logged-in user's profile
updateMyProfile(data: any) {
  return this.http.put(`${this.apiUrl}/users/me`, data);
}

}