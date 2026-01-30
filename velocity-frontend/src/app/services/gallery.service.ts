import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface GalleryImage {
  imageId: number;
  imageUrl: string; // Data URL (data:image/jpeg;base64,...) from backend
  imageBase64?: string; // Base64 string (without data URL prefix)
  contentType?: string; // e.g., "image/jpeg", "image/png"
  imageType: string;
  title?: string;
  description?: string;
  altText?: string;
  displayOrder: number;
  isActive: boolean;
  uploadedBy?: number;
  uploadedByName?: string;
  uploadedAt: Date | string;
}

@Injectable({
  providedIn: 'root'
})
export class GalleryService {
  private readonly API_URL = `${environment.apiUrl}/gallery`;
  
  private gallerySubject = new BehaviorSubject<GalleryImage[]>([]);
  public gallery$ = this.gallerySubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Get images by type (HERO, GALLERY, LOGO, etc.)
   */
  getByType(imageType: string): Observable<GalleryImage[]> {
    return this.http.get<GalleryImage[]>(`${this.API_URL}/type/${imageType}`)
      .pipe(
        tap(images => this.gallerySubject.next(images))
      );
  }

  /**
   * Get all active gallery images
   */
  getActiveGallery(): Observable<GalleryImage[]> {
    return this.http.get<GalleryImage[]>(`${this.API_URL}/active`)
      .pipe(
        tap(images => this.gallerySubject.next(images))
      );
  }
}

