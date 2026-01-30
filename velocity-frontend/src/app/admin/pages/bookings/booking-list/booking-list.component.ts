import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CurrencyInrPipe } from '../../../../shared/pipes/currency-inr.pipe';
import { TimeFormatPipe } from '../../../../shared/pipes/time-format.pipe';

interface Booking {
  bookingId: number;
  courtName: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  customerName: string;
  customerPhone: string;
  totalPrice: number;
  bookingStatus: string;
  paymentStatus: string;
}

@Component({
  selector: 'app-booking-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, CurrencyInrPipe, TimeFormatPipe],
  template: `
    <div class="booking-list">
      <div class="page-header">
        <h1>Booking Management</h1>
        <div class="header-actions">
          <button class="btn btn-secondary" routerLink="/admin/bookings/calendar">
            📅 Calendar View
          </button>
        </div>
      </div>

      <div class="filters">
        <input 
          type="text" 
          [(ngModel)]="searchTerm"
          (ngModelChange)="applyFilters()"
          placeholder="Search by customer name, phone..."
          class="search-input">
        
        <select [(ngModel)]="statusFilter" (ngModelChange)="applyFilters()" class="filter-select">
          <option value="">All Status</option>
          <option value="CONFIRMED">Confirmed</option>
          <option value="TEMP_LOCKED">Temp Locked</option>
          <option value="CANCELLED">Cancelled</option>
          <option value="COMPLETED">Completed</option>
        </select>

        <select [(ngModel)]="paymentFilter" (ngModelChange)="applyFilters()" class="filter-select">
          <option value="">All Payments</option>
          <option value="PAID">Paid</option>
          <option value="PENDING">Pending</option>
          <option value="REFUNDED">Refunded</option>
        </select>

        <input 
          type="date" 
          [(ngModel)]="dateFilter"
          (ngModelChange)="applyFilters()"
          class="date-input">

        <button class="btn btn-outline" (click)="clearFilters()">Clear Filters</button>
      </div>

      <div class="table-container">
        <table class="bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Date & Time</th>
              <th>Court</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let booking of filteredBookings">
              <td>#{{ booking.bookingId }}</td>
              <td>
                <div class="date-time">
                  <div>{{ booking.bookingDate | date:'mediumDate' }}</div>
                  <div class="time">
                    {{ booking.startTime | timeFormat }} - {{ booking.endTime | timeFormat }}
                  </div>
                </div>
              </td>
              <td>{{ booking.courtName }}</td>
              <td>
                <div class="customer-info">
                  <div>{{ booking.customerName }}</div>
                  <div class="phone">{{ booking.customerPhone }}</div>
                </div>
              </td>
              <td class="amount">{{ booking.totalPrice | currencyInr }}</td>
              <td>
                <span class="badge" [class]="'badge-' + booking.bookingStatus.toLowerCase()">
                  {{ booking.bookingStatus }}
                </span>
              </td>
              <td>
                <span class="badge" [class]="'badge-payment-' + booking.paymentStatus.toLowerCase()">
                  {{ booking.paymentStatus }}
                </span>
              </td>
              <td>
                <div class="action-buttons">
                  <button 
                    class="btn-icon" 
                    [routerLink]="['/admin/bookings', booking.bookingId]"
                    title="View Details">
                    👁️
                  </button>
                  <button 
                    class="btn-icon danger" 
                    (click)="cancelBooking(booking.bookingId)"
                    *ngIf="booking.bookingStatus !== 'CANCELLED'"
                    title="Cancel Booking">
                    ❌
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>

        <div *ngIf="filteredBookings.length === 0" class="no-data">
          <p>No bookings found</p>
        </div>
      </div>

      <div class="pagination">
        <button class="btn btn-sm" [disabled]="currentPage === 1">Previous</button>
        <span>Page {{ currentPage }} of {{ totalPages }}</span>
        <button class="btn btn-sm" [disabled]="currentPage === totalPages">Next</button>
      </div>
    </div>
  `,
  styles: [`
    .booking-list {
      max-width: 1400px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
    }

    h1 {
      font-size: 32px;
      margin: 0;
      color: #2c3e50;
    }

    .header-actions {
      display: flex;
      gap: 10px;
    }

    .filters {
      display: flex;
      gap: 15px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }

    .search-input {
      flex: 1;
      min-width: 200px;
      padding: 10px 15px;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 14px;
    }

    .filter-select, .date-input {
      padding: 10px 15px;
      border: 1px solid #ddd;
      border-radius: 6px;
      font-size: 14px;
    }

    .table-container {
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      margin-bottom: 20px;
    }

    .bookings-table {
      width: 100%;
      border-collapse: collapse;
    }

    .bookings-table th {
      background: #f8f9fa;
      padding: 15px;
      text-align: left;
      font-weight: 600;
      color: #2c3e50;
      border-bottom: 2px solid #e9ecef;
    }

    .bookings-table td {
      padding: 15px;
      border-bottom: 1px solid #e9ecef;
    }

    .bookings-table tr:hover {
      background: #f8f9fa;
    }

    .date-time .time {
      font-size: 12px;
      color: #666;
      margin-top: 4px;
    }

    .customer-info .phone {
      font-size: 12px;
      color: #666;
      margin-top: 4px;
    }

    .amount {
      font-weight: 600;
      color: #27ae60;
    }

    .badge {
      padding: 4px 12px;
      border-radius: 12px;
      font-size: 12px;
      font-weight: 500;
      display: inline-block;
    }

    .badge-confirmed {
      background: #d4edda;
      color: #155724;
    }

    .badge-temp_locked {
      background: #fff3cd;
      color: #856404;
    }

    .badge-cancelled {
      background: #f8d7da;
      color: #721c24;
    }

    .badge-completed {
      background: #d1ecf1;
      color: #0c5460;
    }

    .badge-payment-paid {
      background: #d4edda;
      color: #155724;
    }

    .badge-payment-pending {
      background: #fff3cd;
      color: #856404;
    }

    .badge-payment-refunded {
      background: #e2e3e5;
      color: #383d41;
    }

    .action-buttons {
      display: flex;
      gap: 8px;
    }

    .btn-icon {
      padding: 6px 10px;
      border: none;
      background: #f8f9fa;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
      transition: all 0.3s;
    }

    .btn-icon:hover {
      background: #e9ecef;
      transform: scale(1.1);
    }

    .btn-icon.danger:hover {
      background: #f8d7da;
    }

    .no-data {
      padding: 60px;
      text-align: center;
      color: #7f8c8d;
    }

    .pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 20px;
    }

    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: all 0.3s;
    }

    .btn-secondary {
      background: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background: #5a6268;
    }

    .btn-outline {
      background: white;
      border: 1px solid #ddd;
      color: #333;
    }

    .btn-outline:hover {
      background: #f8f9fa;
    }

    .btn-sm {
      padding: 8px 16px;
      font-size: 13px;
    }

    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `]
})
export class BookingListComponent implements OnInit {
  bookings: Booking[] = [];
  filteredBookings: Booking[] = [];
  
  searchTerm = '';
  statusFilter = '';
  paymentFilter = '';
  dateFilter = '';
  
  currentPage = 1;
  totalPages = 1;

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    // TODO: Fetch from API
    this.bookings = [];
    this.filteredBookings = this.bookings;
  }

  applyFilters(): void {
    this.filteredBookings = this.bookings.filter(booking => {
      const matchesSearch = !this.searchTerm || 
        booking.customerName.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        booking.customerPhone.includes(this.searchTerm);
      
      const matchesStatus = !this.statusFilter || booking.bookingStatus === this.statusFilter;
      const matchesPayment = !this.paymentFilter || booking.paymentStatus === this.paymentFilter;
      const matchesDate = !this.dateFilter || booking.bookingDate === this.dateFilter;

      return matchesSearch && matchesStatus && matchesPayment && matchesDate;
    });
  }

  clearFilters(): void {
    this.searchTerm = '';
    this.statusFilter = '';
    this.paymentFilter = '';
    this.dateFilter = '';
    this.applyFilters();
  }

  cancelBooking(bookingId: number): void {
    // TODO: Implement cancellation
    console.log('Cancel booking:', bookingId);
  }
}

