import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-booking-calendar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="booking-calendar">
      <div class="page-header">
        <div>
          <button class="btn-back" routerLink="/admin/bookings">← Back to List</button>
          <h1>Booking Calendar</h1>
        </div>
      </div>

      <div class="calendar-container">
        <p class="placeholder">Calendar view will be implemented here</p>
        <p class="note">This will show a visual calendar grid with all bookings</p>
      </div>
    </div>
  `,
  styles: [`
    .booking-calendar {
      max-width: 1400px;
    }

    .page-header {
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

    .calendar-container {
      background: white;
      border-radius: 8px;
      padding: 60px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      text-align: center;
    }

    .placeholder {
      font-size: 18px;
      color: #7f8c8d;
      margin: 0 0 10px;
    }

    .note {
      font-size: 14px;
      color: #95a5a6;
      margin: 0;
    }
  `]
})
export class BookingCalendarComponent {}

