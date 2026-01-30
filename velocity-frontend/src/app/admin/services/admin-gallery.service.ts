import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { GalleryImage } from '../../services/gallery.service';

export interface UploadImageRequest {
  imageType: string;
  title?: string;
  description?: string;
  displayOrder?: number;
  isActive?: boolean;
}

export interface UpdateImageRequest {
  title?: string;
  description?: string;
  displayOrder: number;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class AdminGalleryService {
  private readonly API_URL = `${environment.apiUrl}/admin/gallery`;

  constructor(private http: HttpClient) {}

  /**
   * Get all gallery images (Admin)
   */
  getAll(): Observable<GalleryImage[]> {
    return this.http.get<GalleryImage[]>(this.API_URL);
  }

  /**
   * Alias for getAll() - for consistency
   */
  getAllImages(): Observable<GalleryImage[]> {
    return this.getAll();
  }

  /**
   * Get available image types
   */
  getAvailableTypes(): Observable<string[]> {
    return this.http.get<string[]>(`${this.API_URL}/available-types`);
  }

  /**
   * Get image by ID (Admin)
   */
  getById(id: number): Observable<GalleryImage> {
    return this.http.get<GalleryImage>(`${this.API_URL}/${id}`);
  }

  /**
   * Create new image (Admin)
   */
  createImage(request: any): Observable<GalleryImage> {
    return this.http.post<GalleryImage>(this.API_URL, request);
  }

  /**
   * Upload single image (Admin)
   */
  uploadImage(formData: FormData): Observable<GalleryImage> {
    return this.http.post<GalleryImage>(`${this.API_URL}/upload`, formData);
  }

  /**
   * Upload multiple images (Admin)
   */
  uploadMultipleImages(formData: FormData): Observable<{ message: string; images: GalleryImage[] }> {
    return this.http.post<{ message: string; images: GalleryImage[] }>(`${this.API_URL}/upload-multiple`, formData);
  }

  /**
   * Update image metadata (Admin)
   */
  updateImage(id: number, request: any): Observable<GalleryImage> {
    return this.http.put<GalleryImage>(`${this.API_URL}/${id}`, request);
  }

  /**
   * Toggle image active status (Admin)
   */
  toggleImageStatus(id: number): Observable<GalleryImage> {
    return this.http.patch<GalleryImage>(`${this.API_URL}/${id}/toggle-status`, {});
  }

  /**
   * Update display order (Admin)
   */
  updateDisplayOrder(id: number, displayOrder: number): Observable<any> {
    return this.http.patch(`${this.API_URL}/${id}/order`, { displayOrder });
  }

  /**
   * Delete image (Admin)
   */
  deleteImage(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}

