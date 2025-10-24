
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private http = inject(HttpClient);
  private API = 'http://localhost:9092/admin'; // match your Spring Boot admin base URL

  // ✅ Create a new Admin
  createAdmin(adminData: any): Observable<any> {
    return this.http.post(`${this.API}/create`, adminData);
  }

  // ✅ Get all Admins
  getAllAdmins(): Observable<any> {
    return this.http.get(`${this.API}/all`);
  }

  // ✅ Get Admin by ID
  getAdminById(id: number): Observable<any> {
    return this.http.get(`${this.API}/id/${id}`);
  }

  // ✅ Update Admin
  updateAdmin(id: number, adminData: any): Observable<any> {
    return this.http.put(`${this.API}/update/${id}`, adminData);
  }

  // ✅ Delete Admin
  deleteAdmin(id: number): Observable<any> {
    return this.http.delete(`${this.API}/delete/${id}`);
  }

  // ✅ (Optional) Home Page Endpoint
  getHomeMessage(): Observable<any> {
    return this.http.get(`${this.API}/`, { responseType: 'text' });
  }

  // ✅ (Optional) Dashboard HTML Page
  getDashboardPage(): Observable<any> {
    return this.http.get(`${this.API}/dashboard`, { responseType: 'text' });
  }
}

