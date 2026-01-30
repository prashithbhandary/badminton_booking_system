import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface DashboardStats {
  todayBookings: number;
  todayRevenue: number;
  totalActiveCourts: number;
  pendingBookings: number;
  weekBookings: number;
  weekRevenue: number;
  monthBookings: number;
  monthRevenue: number;
  courtUtilization: CourtUtilization[];
  recentBookings: RecentBooking[];
  upcomingBookings: UpcomingBooking[];
  weeklyRevenue: DailyRevenue[];
}

export interface CourtUtilization {
  courtId: number;
  courtName: string;
  totalBookings: number;
  utilizationRate: number;
}

export interface RecentBooking {
  bookingId: number;
  customerName: string;
  customerPhone: string;
  courtName: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  bookingStatus: string;
  createdAt: string;
}

export interface UpcomingBooking {
  bookingId: number;
  customerName: string;
  customerPhone: string;
  courtName: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
}

export interface DailyRevenue {
  date: string;
  revenue: number;
  bookingCount: number;
}

@Injectable({
  providedIn: 'root'
})
export class AdminDashboardService {
  private readonly API_URL = `${environment.apiUrl}/admin/dashboard`;

  constructor(private http: HttpClient) {}

  getDashboardStats(): Observable<DashboardStats> {
    return this.http.get<DashboardStats>(`${this.API_URL}/stats`);
  }
}

