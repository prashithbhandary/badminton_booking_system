import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { CurrencyInrPipe } from '../../../../shared/pipes/currency-inr.pipe';
import { TimeFormatPipe } from '../../../../shared/pipes/time-format.pipe';
import { ConfirmationDialogComponent } from '../../../../shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-booking-details',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyInrPipe, TimeFormatPipe, ConfirmationDialogComponent],
  template: `
    <div class="booking-details">
      <div class="page-header">
        <div>
          <button class="btn-back" routerLink="/admin/bookings">← Back</button>
          <h1>Booking Details #{{ bookingId }}</h1>
        </div>
        <div class="header-actions">
          <button class="btn btn-danger" (click)="showCancelDialog = true">Cancel Booking</button>
          <button class="btn btn-primary" (click)="refundBooking()">Process Refund</button>
        </div>
      </div>

      <div class="details-grid">
        <div class="detail-section">
          <h2>Booking Information</h2>
          <div class="detail-row">
            <span class="label">Booking ID:</span>
            <span class="value">#{{ bookingId }}</span>
          </div>
          <div class="detail-row">
            <span class="label">Status:</span>
            <span class="badge badge-confirmed">CONFIRMED</span>
          </div>
          <div class="detail-row">
            <span class="label">Payment Status:</span>
            <span class="badge badge-payment-paid">PAID</span>
          </div>
          <div class="detail-row">
            <span class="label">Created At:</span>
            <span class="value">Jan 15, 2025 10:30 AM</span>
          </div>
        </div>

        <div class="detail-section">
          <h2>Court & Schedule</h2>
          <div class="detail-row">
            <span class="label">Court:</span>
            <span class="value">Court 1</span>
          </div>
          <div class="detail-row">
            <span class="label">Date:</span>
            <span class="value">Jan 20, 2025</span>
          </div>
          <div class="detail-row">
            <span class="label">Time:</span>
            <span class="value">6:00 PM - 7:00 PM</span>
          </div>
          <div class="detail-row">
            <span class="label">Duration:</span>
            <span class="value">1 hour</span>
          </div>
        </div>

        <div class="detail-section">
          <h2>Customer Information</h2>
          <div class="detail-row">
            <span class="label">Name:</span>
            <span class="value">John Doe</span>
          </div>
          <div class="detail-row">
            <span class="label">Phone:</span>
            <span class="value">+91 98765 43210</span>
          </div>
          <div class="detail-row">
            <span class="label">Email:</span>
            <span class="value">john&#64;example.com</span>
          </div>
        </div>

        <div class="detail-section">
          <h2>Payment Information</h2>
          <div class="detail-row">
            <span class="label">Total Amount:</span>
            <span class="value amount">₹300.00</span>
          </div>
          <div class="detail-row">
            <span class="label">Payment Method:</span>
            <span class="value">Razorpay</span>
          </div>
          <div class="detail-row">
            <span class="label">Payment ID:</span>
            <span class="value">pay_ABC123XYZ</span>
          </div>
          <div class="detail-row">
            <span class="label">Order ID:</span>
            <span class="value">order_ABC123XYZ</span>
          </div>
        </div>
      </div>

      <app-confirmation-dialog
        [isOpen]="showCancelDialog"
        [title]="'Cancel Booking'"
        [message]="'Are you sure you want to cancel this booking? This action cannot be undone.'"
        [confirmText]="'Yes, Cancel'"
        [cancelText]="'No, Keep It'"
        [type]="'danger'"
        (confirm)="confirmCancel()"
        (cancel)="showCancelDialog = false">
      </app-confirmation-dialog>
    </div>
  `,
  styles: [`
    .booking-details {
      max-width: 1200px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 30px;
    }

    .btn-back {
      background: none;
      border: none;
      color: #3498db;
      font-size: 14px;
      cursor: pointer;
      margin-bottom: 10px;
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

    .details-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 20px;
    }

    .detail-section {
      background: white;
      border-radius: 8px;
      padding: 24px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .detail-section h2 {
      font-size: 18px;
      margin: 0 0 20px;
      color: #2c3e50;
      border-bottom: 2px solid #e9ecef;
      padding-bottom: 10px;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px 0;
      border-bottom: 1px solid #f8f9fa;
    }

    .detail-row:last-child {
      border-bottom: none;
    }

    .label {
      font-weight: 500;
      color: #7f8c8d;
    }

    .value {
      color: #2c3e50;
      font-weight: 600;
    }

    .value.amount {
      color: #27ae60;
      font-size: 20px;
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

    .badge-payment-paid {
      background: #d4edda;
      color: #155724;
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

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn-danger:hover {
      background: #c82333;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-primary:hover {
      background: #0056b3;
    }
  `]
})
export class BookingDetailsComponent implements OnInit {
  bookingId: number = 0;
  showCancelDialog = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.bookingId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadBookingDetails();
  }

  loadBookingDetails(): void {
    // TODO: Fetch from API
  }

  confirmCancel(): void {
    // TODO: Implement cancellation
    this.showCancelDialog = false;
  }

  refundBooking(): void {
    // TODO: Implement refund
  }
}

