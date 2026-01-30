import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface Court {
  courtId: number;
  courtName: string;
  pricePerHour: number;
  isActive: boolean;
}

export interface CreateCourtRequest {
  courtName: string;
  pricePerHour: number;
  isActive: boolean;
}

export interface UpdateCourtRequest {
  courtName?: string;
  pricePerHour?: number;
  isActive?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AdminCourtService {
  private readonly API_URL = `${environment.apiUrl}/admin/courts`;

  constructor(private http: HttpClient) {}

  /**
   * Get all courts
   */
  getAllCourts(): Observable<Court[]> {
    return this.http.get<Court[]>(this.API_URL);
  }

  /**
   * Get a specific court by ID
   */
  getCourtById(id: number): Observable<Court> {
    return this.http.get<Court>(`${this.API_URL}/${id}`);
  }

  /**
   * Create a new court
   */
  createCourt(request: CreateCourtRequest): Observable<Court> {
    return this.http.post<Court>(this.API_URL, request);
  }

  /**
   * Update an existing court
   */
  updateCourt(id: number, request: UpdateCourtRequest): Observable<Court> {
    return this.http.put<Court>(`${this.API_URL}/${id}`, request);
  }

  /**
   * Toggle court active/inactive status
   */
  toggleCourtStatus(id: number): Observable<Court> {
    return this.http.post<Court>(`${this.API_URL}/${id}/toggle-status`, {});
  }

  /**
   * Delete a court
   */
  deleteCourt(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}
