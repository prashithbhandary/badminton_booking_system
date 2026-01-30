import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Admin {
  adminId: number;
  username: string;
  fullName?: string;
  role: string;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
}

export interface CreateAdminRequest {
  username: string;
  password: string;
  fullName?: string;
  role: 'ADMIN' | 'SUPER_ADMIN';
}

export interface UpdateAdminRequest {
  username?: string;
  fullName?: string;
  role?: 'ADMIN' | 'SUPER_ADMIN';
}

export interface ChangePasswordRequest {
  newPassword: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminManagementService {
  private readonly API_URL = `${environment.apiUrl}/admin/management`;

  constructor(private http: HttpClient) {}

  getAllAdmins(): Observable<Admin[]> {
    return this.http.get<Admin[]>(this.API_URL);
  }

  getAdminById(id: number): Observable<Admin> {
    return this.http.get<Admin>(`${this.API_URL}/${id}`);
  }

  createAdmin(request: CreateAdminRequest): Observable<Admin> {
    return this.http.post<Admin>(this.API_URL, request);
  }

  updateAdmin(id: number, request: UpdateAdminRequest): Observable<Admin> {
    return this.http.put<Admin>(`${this.API_URL}/${id}`, request);
  }

  changePassword(id: number, newPassword: string): Observable<any> {
    return this.http.post(`${this.API_URL}/${id}/change-password`, { newPassword });
  }

  deactivateAdmin(id: number): Observable<any> {
    return this.http.post(`${this.API_URL}/${id}/deactivate`, {});
  }

  activateAdmin(id: number): Observable<any> {
    return this.http.post(`${this.API_URL}/${id}/activate`, {});
  }

  deleteAdmin(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}

