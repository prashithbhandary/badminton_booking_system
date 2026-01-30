import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ContentItem } from '../../services/content.service';

export interface CreateContentRequest {
  contentKey: string;
  contentValue: string;
  category: string;
}

export interface UpdateContentRequest {
  contentValue: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminContentService {
  private readonly API_URL = `${environment.apiUrl}/admin/content`;

  constructor(private http: HttpClient) {}

  /**
   * Get all content items (Admin)
   */
  getAll(): Observable<ContentItem[]> {
    return this.http.get<ContentItem[]>(this.API_URL);
  }

  /**
   * Alias for getAll() - for consistency
   */
  getAllContent(): Observable<ContentItem[]> {
    return this.getAll();
  }

  /**
   * Get content items by category
   */
  getContentByCategory(category: string): Observable<ContentItem[]> {
    return this.http.get<ContentItem[]>(`${this.API_URL}/category/${category}`);
  }

  /**
   * Get available content keys
   */
  getAvailableKeys(): Observable<string[]> {
    return this.http.get<string[]>(`${this.API_URL}/available-keys`);
  }

  /**
   * Get content by ID (Admin)
   */
  getById(id: number): Observable<ContentItem> {
    return this.http.get<ContentItem>(`${this.API_URL}/${id}`);
  }

  /**
   * Create new content (Admin)
   */
  create(request: CreateContentRequest): Observable<ContentItem> {
    return this.http.post<ContentItem>(this.API_URL, request);
  }

  /**
   * Create or update content item (upsert based on key)
   */
  createOrUpdateContent(item: Partial<any>): Observable<ContentItem> {
    // Use the upsert endpoint which handles create or update based on key
    return this.http.post<ContentItem>(`${this.API_URL}/upsert`, {
      contentKey: item['key'],
      contentValue: item['value'],
      category: item['category']
    });
  }

  /**
   * Update content (Admin)
   */
  update(id: number, request: UpdateContentRequest): Observable<ContentItem> {
    return this.http.put<ContentItem>(`${this.API_URL}/${id}`, request);
  }

  /**
   * Delete content (Admin)
   */
  delete(id: number): Observable<any> {
    return this.http.delete(`${this.API_URL}/${id}`);
  }
}

