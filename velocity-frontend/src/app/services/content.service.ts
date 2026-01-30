import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ContentItem {
  contentId: number;
  contentKey: string;
  contentValue: string;
  category: string;
  updatedBy?: number;
  updatedByName?: string;
  updatedAt: Date;
  // Aliases for compatibility
  key?: string;
  value?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private readonly API_URL = `${environment.apiUrl}/content`;

  constructor(private http: HttpClient) {}

  /**
   * Get content by key (e.g., "CONTACT_PHONE", "ABOUT_US")
   */
  getByKey(contentKey: string): Observable<ContentItem> {
    return this.http.get<ContentItem>(`${this.API_URL}/${contentKey}`);
  }

  /**
   * Get all content by category (e.g., "CONTACT", "ABOUT", "OPERATING_HOURS")
   */
  getByCategory(category: string): Observable<ContentItem[]> {
    return this.http.get<ContentItem[]>(`${this.API_URL}/category/${category}`);
  }

  // Convenience methods for common content
  
  getContactInfo(): Observable<ContentItem[]> {
    return this.getByCategory('CONTACT');
  }

  getOperatingHours(): Observable<ContentItem[]> {
    return this.getByCategory('OPERATING_HOURS');
  }

  getAboutUs(): Observable<ContentItem> {
    return this.getByKey('ABOUT_US');
  }
}

