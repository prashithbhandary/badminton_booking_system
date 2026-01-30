import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Court {
  courtId: number;
  courtName: string;
  pricePerHour: number;
  isActive: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class CourtService {
  private readonly API_URL = `${environment.apiUrl}/courts`;
  private courtsSubject = new BehaviorSubject<Court[]>([]);
  public courts$ = this.courtsSubject.asObservable();

  constructor(private http: HttpClient) {}

  /**
   * Get all courts
   */
  getAllCourts(): Observable<Court[]> {
    return this.http.get<Court[]>(this.API_URL)
      .pipe(
        tap(courts => this.courtsSubject.next(courts))
      );
  }

  /**
   * Get active courts only
   */
  getActiveCourts(): Observable<Court[]> {
    return this.http.get<Court[]>(`${this.API_URL}/active`)
      .pipe(
        tap(courts => this.courtsSubject.next(courts))
      );
  }

  /**
   * Get court by ID
   */
  getCourtById(id: number): Observable<Court> {
    return this.http.get<Court>(`${this.API_URL}/${id}`);
  }

  /**
   * Get current courts from cache
   */
  getCurrentCourts(): Court[] {
    return this.courtsSubject.value;
  }
}

