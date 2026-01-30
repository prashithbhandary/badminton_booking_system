import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface AdminBooking {
  bookingId: number;
  courtId: number;
  courtName: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  totalPrice: number;
  bookingStatus: string;
  paymentStatus: string;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: string;
}

export interface BookingFilters {
  searchTerm?: string;
  status?: string;
  paymentStatus?: string;
  startDate?: string;
  endDate?: string;
  courtId?: number;
  page?: number;
  pageSize?: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminBookingService {
  private readonly API_URL = `${environment.apiUrl}/admin/bookings`;

  constructor(private http: HttpClient) {}

  /**
   * Get all bookings with filters
   */
  getBookings(filters?: BookingFilters): Observable<any> {
    return this.http.get(`${this.API_URL}`, { params: filters as any });
  }

  /**
   * Get booking by ID
   */
  getBookingById(id: number): Observable<AdminBooking> {
    return this.http.get<AdminBooking>(`${this.API_URL}/${id}`);
  }

  /**
   * Cancel booking
   */
  cancelBooking(id: number, reason?: string): Observable<any> {
    return this.http.post(`${this.API_URL}/${id}/cancel`, { reason });
  }

  /**
   * Process refund
   */
  refundBooking(id: number, amount?: number): Observable<any> {
    return this.http.post(`${this.API_URL}/${id}/refund`, { amount });
  }

  /**
   * Get dashboard statistics
   */
  getDashboardStats(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/admin/dashboard/stats`);
  }

  /**
   * Get bookings for calendar view
   */
  getBookingsCalendar(startDate: string, endDate: string): Observable<any> {
    return this.http.get(`${this.API_URL}/calendar`, {
      params: { startDate, endDate }
    });
  }
}

