import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface RevenueReport {
  daily: { date: string; amount: number }[];
  weekly: { week: string; amount: number }[];
  monthly: { month: string; amount: number }[];
  total: number;
}

export interface BookingAnalytics {
  totalBookings: number;
  confirmedBookings: number;
  cancelledBookings: number;
  cancellationRate: number;
  peakHours: { hour: number; count: number }[];
  popularCourts: { courtName: string; count: number }[];
}

export interface CustomerInsights {
  totalCustomers: number;
  newCustomers: number;
  repeatCustomers: number;
  activeMembers: number;
  customerRetentionRate: number;
  topCustomers: { name: string; bookingCount: number }[];
}

@Injectable({
  providedIn: 'root'
})
export class AdminReportService {
  private readonly API_URL = `${environment.apiUrl}/admin/reports`;

  constructor(private http: HttpClient) {}

  /**
   * Get revenue report
   */
  getRevenueReport(startDate?: string, endDate?: string): Observable<RevenueReport> {
    return this.http.get<RevenueReport>(`${this.API_URL}/revenue`, {
      params: { startDate: startDate || '', endDate: endDate || '' }
    });
  }

  /**
   * Get booking analytics
   */
  getBookingAnalytics(startDate?: string, endDate?: string): Observable<BookingAnalytics> {
    return this.http.get<BookingAnalytics>(`${this.API_URL}/bookings`, {
      params: { startDate: startDate || '', endDate: endDate || '' }
    });
  }

  /**
   * Get customer insights
   */
  getCustomerInsights(): Observable<CustomerInsights> {
    return this.http.get<CustomerInsights>(`${this.API_URL}/customers`);
  }

  /**
   * Export report to Excel
   */
  exportReport(reportType: 'revenue' | 'bookings' | 'customers', format: 'excel' | 'pdf' = 'excel'): Observable<Blob> {
    return this.http.get(`${this.API_URL}/export/${reportType}`, {
      params: { format },
      responseType: 'blob'
    });
  }
}

