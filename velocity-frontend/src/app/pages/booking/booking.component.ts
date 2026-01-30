import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { BookingService, AvailabilityResponse, BookingRequest, BookingResponse, BookingConfirmation, PaymentRequest, PaymentResponse, PaymentVerificationRequest } from '../../services/booking.service';
import { Subscription, interval } from 'rxjs';
import { SignalrService } from '../../services/signalr.service';

interface TimeSlot {
  time: string;
  displayTime: string;
  startTime: string;
  endTime: string;
  available: boolean;
  availableCount?: number;
}

interface DateOption {
  date: Date;
  dateString: string;
  dayName: string;
  dayNumber: number;
  monthName: string;
  isToday: boolean;
  isSelected: boolean;
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  providers: [BookingService],
  template: `
  <!-- Add padding-top for fixed header -->
  <div class="min-vh-100 bg-light" style="padding-top: 80px;">
    
    <!-- Selection Step -->
    <div class="container py-4 py-md-5" *ngIf="currentStep === 'selection'">
      <div class="row justify-content-center">
        <div class="col-12 col-md-10 col-lg-8 col-xl-6">
          <div class="card shadow-sm border-0">
            <div class="card-body p-4 p-md-5">
              <form (submit)="proceedToDetails(); $event.preventDefault()">
                
                <!-- Date Field -->
                <div class="mb-4">
                  <label class="form-label d-flex align-items-center fw-semibold">
                    <svg class="me-2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                    </svg>
                    Select Date
                  </label>
                  <input
                    type="date"
                    class="form-control form-control-lg"
                    [(ngModel)]="selectedDateInput"
                    [min]="minDate"
                    [max]="maxDate"
                    (change)="onDateInputChange()"
                    required
                    name="date">
                  <small class="form-text text-muted mt-1 d-block">Choose a date from today onwards</small>
                </div>

                <!-- Time Field -->
<div class="mb-4" *ngIf="selectedDate">
  <label class="form-label d-flex align-items-center fw-semibold">
    <svg class="me-2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
    </svg>
    Select Time
  </label>
  
  <!-- Hour Grid -->
  <div class="time-grid">
    <button
      *ngFor="let slot of timeSlots"
      type="button"
      class="time-button"
      [class.selected]="selectedStartTime === slot.startTime"
      [class.unavailable]="!slot.available"
      [disabled]="!slot.available"
      (click)="selectTimeSlotButton(slot)">
      <span class="time-text">{{ slot.displayTime }}</span>
      <span class="time-badge" *ngIf="!slot.available">Full</span>
    </button>
  </div>
  
  <small class="form-text text-muted mt-2 d-block">
    <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24" class="me-1">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z"/>
    </svg>
    Select an available time slot. All bookings start on the hour (:00 minutes).
  </small>
  
  <!-- Availability Badge -->
  <div *ngIf="selectedStartTime && availabilityInfo" class="mt-3">
    <div [class]="availabilityInfo.isAvailable ? 'alert alert-success border-0 py-2 px-3' : 'alert alert-danger border-0 py-2 px-3'">
      <strong>{{ availabilityInfo.isAvailable ? '✓ Available' : '✕ Unavailable' }}</strong>
      <span class="ms-2">{{ availabilityInfo.message }}</span>
    </div>
  </div>
</div>

                <!-- Duration Field -->
                <div class="mb-4" *ngIf="selectedStartTime && availabilityInfo?.isAvailable">
                  <label class="form-label d-flex align-items-center fw-semibold">
                    <svg class="me-2" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"/>
                    </svg>
                    Duration (Hours)
                  </label>
                  <select
                    class="form-select form-select-lg"
                    [(ngModel)]="selectedDuration"
                    (change)="onDurationChange()"
                    required
                    name="duration">
                    <option value="">Select duration</option>
                    <option value="1">1 Hour</option>
                    <option value="2">2 Hours</option>
                    <option value="3">3 Hours</option>
                  </select>
                  <small class="form-text text-muted mt-1 d-block">Select how long you want to book the court</small>
                </div>

                <!-- Pricing Info -->
                <div *ngIf="selectedDuration && selectedDuration !== ''" class="alert alert-success border-0 mb-4">
                  <p class="mb-1"><strong>Pricing:</strong> ₹300 per hour</p>
                  <p class="mb-0 fs-5 fw-bold text-success">Total: ₹{{calculateTotal()}}</p>
                </div>

                <!-- Action Buttons -->
                <div *ngIf="selectedDuration && selectedDuration !== ''" class="d-grid gap-2 d-md-flex">
                  <button
                    type="submit"
                    class="btn btn-success btn-lg flex-md-fill"
                    [disabled]="!canProceedToDetails()">
                    Book Now
                  </button>
                  <button
                    type="button"
                    class="btn btn-outline-secondary btn-lg flex-md-fill"
                    (click)="clearForm()">
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Details Step -->
    <div class="container py-4 py-md-5" *ngIf="currentStep === 'details'">
      <div class="row justify-content-center">
        <div class="col-12 col-md-10 col-lg-8 col-xl-6">
          <div class="card shadow-sm border-0">
            <div class="card-body p-4 p-md-5">
              <div class="text-center mb-4">
                <h2 class="h3 fw-bold mb-2">Contact Details</h2>
                <p class="text-muted">We'll send your booking confirmation here</p>
              </div>

              <form (submit)="lockBooking(); $event.preventDefault()">
                <div class="mb-3">
                  <label class="form-label fw-semibold">Mobile Number</label>
                  <input
                    type="tel"
                    class="form-control form-control-lg"
                    [(ngModel)]="customerPhone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    maxlength="15"
                    required>
                </div>

                <div class="mb-3">
                  <label class="form-label fw-semibold">Email Address</label>
                  <input
                    type="email"
                    class="form-control form-control-lg"
                    [(ngModel)]="customerEmail"
                    name="email"
                    placeholder="your@email.com"
                    required>
                </div>

                <div class="mb-4">
                  <label class="form-label fw-semibold">Name (Optional)</label>
                  <input
                    type="text"
                    class="form-control form-control-lg"
                    [(ngModel)]="customerName"
                    name="name"
                    placeholder="Your name"
                    maxlength="100">
                </div>

                <!-- Summary -->
                <div class="card bg-light border-0 mb-4">
                  <div class="card-body">
                    <h6 class="fw-bold mb-3">Booking Summary</h6>
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Date:</span>
                      <span class="fw-medium">{{getSelectedDateDisplay()}}</span>
                    </div>
                    <div class="d-flex justify-content-between mb-2">
                      <span class="text-muted">Time:</span>
                      <span class="fw-medium">{{getSelectedTimeDisplay()}}</span>
                    </div>
                    <hr>
                    <div class="d-flex justify-content-between fs-5 fw-bold">
                      <span>Total:</span>
                      <span class="text-success">₹{{calculateTotal()}}</span>
                    </div>
                  </div>
                </div>

                <!-- Actions -->
                <div class="d-grid gap-2 d-md-flex">
                  <button
                    type="button"
                    class="btn btn-outline-secondary btn-lg"
                    (click)="backToSelection()">
                    ← Back
                  </button>
                  <button
                    type="submit"
                    class="btn btn-success btn-lg flex-md-fill"
                    [disabled]="!isContactFormValid() || lockingBooking">
                    {{lockingBooking ? 'Processing...' : 'Proceed to Payment'}}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Confirmation Step -->
    <div class="container py-4 py-md-5" *ngIf="currentStep === 'confirmation'">
      <div class="row justify-content-center">
        <div class="col-12 col-md-10 col-lg-8 col-xl-6">
          <div class="card shadow-sm border-0">
            <div class="card-body p-4 p-md-5">
              <!-- Timer -->
              <div [class]="remainingSeconds <= 60 ? 'alert alert-danger' : 'alert alert-info'" class="d-flex align-items-center justify-content-center gap-2 mb-4">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <span class="fw-medium">Complete payment in</span>
                <span class="fw-bold fs-5">{{getMinutes()}}:{{getSeconds()}}</span>
              </div>

              <div class="text-center mb-4">
                <h2 class="h3 fw-bold mb-1">{{lockedBooking?.courtName}} Reserved</h2>
                <p class="text-muted">Your slot is temporarily locked</p>
              </div>

              <!-- Details -->
              <div class="card bg-light border-0 mb-4">
                <div class="card-body">
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted">Date:</span>
                    <span class="fw-medium">{{getSelectedDateDisplay()}}</span>
                  </div>
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted">Time:</span>
                    <span class="fw-medium">{{lockedBooking?.startTime}} - {{lockedBooking?.endTime}}</span>
                  </div>
                  <hr>
                  <div class="d-flex justify-content-between fs-5 fw-bold">
                    <span>Amount:</span>
                    <span class="text-success">₹{{lockedBooking?.totalPrice}}</span>
                  </div>
                </div>
              </div>

              <button
                class="btn btn-success btn-lg w-100 d-flex align-items-center justify-content-center gap-2"
                (click)="confirmBooking()"
                [disabled]="confirmingBooking">
                <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                </svg>
                {{confirmingBooking ? 'Processing...' : 'Pay Now'}}
              </button>

              <p class="text-center text-muted small mt-3 mb-0">Your slot will be released if payment is not completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Success Step -->
    <div class="container py-4 py-md-5" *ngIf="currentStep === 'success'">
      <div class="row justify-content-center">
        <div class="col-12 col-md-10 col-lg-8 col-xl-6">
          <div class="card shadow-sm border-0">
            <div class="card-body p-4 p-md-5 text-center">
              <div class="bg-success rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style="width: 80px; height: 80px;">
                <svg width="40" height="40" fill="white" stroke="white" stroke-width="3" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
                </svg>
              </div>

              <h1 class="h2 fw-bold mb-2">Booking Confirmed!</h1>
              <p class="text-muted mb-4">Your badminton court has been booked successfully</p>

              <div class="alert alert-light mb-4">
                Booking ID: <strong class="text-success fs-5">#{{confirmedBooking?.bookingId}}</strong>
              </div>

              <div class="card bg-light border-0 mb-4 text-start">
                <div class="card-body">
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted">Court:</span>
                    <span class="fw-medium">{{confirmedBooking?.courtName}}</span>
                  </div>
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted">Date:</span>
                    <span class="fw-medium">{{confirmedBooking?.formattedDate}}</span>
                  </div>
                  <div class="d-flex justify-content-between mb-2">
                    <span class="text-muted">Time:</span>
                    <span class="fw-medium">{{confirmedBooking?.formattedTime}}</span>
                  </div>
                  <hr>
                  <div class="d-flex justify-content-between fs-5 fw-bold">
                    <span>Amount Paid:</span>
                    <span class="text-success">₹{{confirmedBooking?.totalPrice}}</span>
                  </div>
                </div>
              </div>

              <button
                class="btn btn-success btn-lg w-100"
                (click)="newBooking()">
                Make Another Booking
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
`,
  styles: [`
  /* Bootstrap color customization */
  .btn-success {
    background-color: #16a34a;
    border-color: #16a34a;
  }
  
  .btn-success:hover:not(:disabled) {
    background-color: #15803d;
    border-color: #15803d;
  }
  
  /* ✅ FIX: Clear button visible border */
  .btn-outline-secondary {
    color: #6c757d;
    border-color: #6c757d;
    background-color: transparent;
  }
  
  .btn-outline-secondary:hover:not(:disabled) {
    color: #fff;
    background-color: #6c757d;
    border-color: #6c757d;
  }
  
  .btn-outline-secondary {
  color: #6c757d !important;
  border: 1px solid #6c757d !important;  
  background-color: transparent !important;
}

.btn-outline-secondary:hover:not(:disabled) {
  color: #fff !important;
  background-color: #6c757d !important;
  border-color: #6c757d !important;
}
  
  .text-success {
    color: #16a34a !important;
  }
  
  .bg-success {
    background-color: #16a34a !important;
  }
  
  .alert-success {
    background-color: rgba(22, 163, 74, 0.1);
    border: none;
    color: #15803d;
  }
  
  .badge.bg-success {
    background-color: #16a34a !important;
  }

  /* Time Grid */
  .time-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: 0.75rem;
    margin-top: 0.75rem;
  }
  
  .time-button {
    position: relative;
    padding: 0.75rem 0.5rem;
    border: 2px solid #e5e7eb;
    background: white;
    border-radius: 0.5rem;
    cursor: pointer;
    transition: all 0.2s ease;
    font-weight: 500;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
  }
  
  .time-button:hover:not(:disabled):not(.selected) {
    border-color: #16a34a;
    background: #f0fdf4;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(22, 163, 74, 0.15);
  }
  
  /* ✅ FIX: Selected state - no hover effects */
  .time-button.selected {
    border-color: #16a34a;
    background: #16a34a;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
  }
  
  /* ✅ FIX: Keep selected slot green on hover */
  .time-button.selected:hover {
    border-color: #16a34a;
    background: #16a34a;
    color: white;
    transform: translateY(-2px);
  }
  
  .time-button.unavailable {
    background: #f9fafb;
    border-color: #e5e7eb;
    color: #9ca3af;
    cursor: not-allowed;
    opacity: 0.6;
  }
  
  .time-button:disabled {
    cursor: not-allowed;
  }
  
  .time-text {
    font-size: 0.9375rem;
    font-weight: 600;
  }
  
  .time-badge {
    font-size: 0.6875rem;
    padding: 0.125rem 0.375rem;
    background: #fee2e2;
    color: #dc2626;
    border-radius: 0.25rem;
    font-weight: 600;
  }
  
  .time-button.selected .time-badge {
    background: rgba(255, 255, 255, 0.2);
    color: white;
  }
  
  /* Responsive adjustments */
  @media (max-width: 576px) {
    .time-grid {
      grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
      gap: 0.5rem;
    }
    
    .time-button {
      padding: 0.5rem 0.25rem;
    }
    
    .time-text {
      font-size: 0.875rem;
    }
  }
`]
})
export class BookingComponent implements OnInit, OnDestroy {
  // ALL YOUR EXISTING PROPERTIES AND METHODS REMAIN UNCHANGED
  currentStep: 'selection' | 'details' | 'confirmation' | 'success' = 'selection';

  dateOptions: DateOption[] = [];
  selectedDate = '';
  selectedDateInput = '';
  minDate = '';
  maxDate = '';

  selectedStartTime = '';
  selectedTimeInput = '';
  selectedDuration = '';
  timeSlots: TimeSlot[] = [];

  customerPhone = '';
  customerEmail = '';
  customerName = '';

  availabilityInfo: AvailabilityResponse | null = null;
  lockedBooking: BookingResponse | null = null;
  confirmedBooking: BookingConfirmation | null = null;

  checkingAvailability = false;
  lockingBooking = false;
  confirmingBooking = false;

  remainingSeconds = 0;
  private timerSubscription?: Subscription;
  private availabilityCheckSubscription?: Subscription;
  private signalrSubscriptions: Subscription[] = [];
  private currentDateRoom: string = '';

  constructor(
    private bookingService: BookingService,
    private signalrService: SignalrService
  ) { }

  async ngOnInit() {
    // IST timezone handling
    const now = new Date();
    const istOffset = 5.5 * 60 * 60 * 1000;
    const utcTime = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istTime = new Date(utcTime + istOffset);

    // Set dates
    this.minDate = istTime.toISOString().split('T')[0];
    this.selectedDate = this.minDate;
    this.selectedDateInput = this.minDate;

    const maxDate = new Date(istTime);
    maxDate.setDate(istTime.getDate() + 30);
    this.maxDate = maxDate.toISOString().split('T')[0];

    // Generate date options
    this.generateDateOptions();

    // ✅ Generate time slots
    this.generateTimeSlots();

    // Connect to SignalR
    await this.signalrService.startConnection();

    // Setup SignalR listeners (CORRECT METHOD NAME)
    this.setupSignalRListeners();

    // Join date room
    this.currentDateRoom = this.selectedDate;
    await this.signalrService.joinDateRoom(this.selectedDate);
  }

  ngOnDestroy() {
    this.stopTimer();
    this.stopAvailabilityPolling();
    this.signalrSubscriptions.forEach(sub => sub.unsubscribe());
    if (this.currentDateRoom) {
      this.signalrService.leaveDateRoom(this.currentDateRoom).catch(() => { });
    }
    this.signalrService.stopConnection().catch(() => { });
  }

  // ALL YOUR EXISTING METHODS REMAIN EXACTLY THE SAME
  generateDateOptions() {
    const today = new Date();
    this.dateOptions = [];
    for (let i = 0; i < 30; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + i);
      this.dateOptions.push({
        date,
        dateString: date.toISOString().split('T')[0],
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNumber: date.getDate(),
        monthName: date.toLocaleDateString('en-US', { month: 'short' }),
        isToday: i === 0,
        isSelected: false
      });
    }
  }

  // Helper: returns current time in IST as a Date
  private nowInIST(): Date {
    const now = new Date();
    const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istOffsetMs = 5.5 * 60 * 60 * 1000;
    return new Date(utc + istOffsetMs);
  }

  /**
   * Generate only whole-hour slots (e.g. 06:00, 07:00 ...)
   * and apply the 15-minute cutoff rule for today's date.
   */
  generateTimeSlots() {
    this.timeSlots = [];

    // Use selectedDate; if not set, use today's date (but user must set a date)
    if (!this.selectedDate) return;

    // Parse selected date as local date (we will compare only Y/M/D with IST now)
    const selectedDateObj = new Date(`${this.selectedDate}T00:00:00`); // midnight local

    // Current IST time
    const istNow = this.nowInIST();
    const isToday =
      selectedDateObj.getFullYear() === istNow.getFullYear() &&
      selectedDateObj.getMonth() === istNow.getMonth() &&
      selectedDateObj.getDate() === istNow.getDate();

    const currentHour = istNow.getHours();
    const currentMinutes = istNow.getMinutes();

    // Operating hours: 6:00 .. 22:00 (last slot starts at 21:00 ends 22:00)
    for (let hour = 6; hour < 22; hour++) {
      // Build display & start/end strings
      const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
      const period = hour >= 12 ? 'PM' : 'AM';
      const displayTime = `${displayHour}:00 ${period}`;

      const startTime = `${hour.toString().padStart(2, '0')}:00:00`;
      const endHour = hour + 1;
      const endTime = `${endHour.toString().padStart(2, '0')}:00:00`;

      // Default available = true; we will flag unavailable for past or cutoff
      let available = true;

      // If slot is in the past relative to IST, mark unavailable
      if (isToday) {
        // If hour < currentHour => slot started already -> unavailable
        if (hour < currentHour) {
          available = false;
        } else if (hour === currentHour) {
          // The current hour slot (e.g., now 15:05 and slot is 15:00) should be unavailable
          available = false;
        } else if (hour === currentHour + 1) {
          // This is the NEXT hour (e.g., now 15:05, this is 16:00)
          // Apply the 15-minute cutoff rule:
          // if currentMinutes >= 45 => NEXT hour cannot be booked
          if (currentMinutes >= 45) {
            available = false;
          } else {
            // ok, available
            available = true;
          }
        } else {
          // hour > currentHour + 1 -> future hours -> available
          available = true;
        }
      } else {
        // Not today => allow all hours in the operating window
        available = true;
      }

      // Push slot
      this.timeSlots.push({
        time: startTime,          // "15:00:00"
        displayTime: displayTime, // "3:00 PM"
        startTime: startTime,
        endTime: endTime,
        available: available,
        availableCount: 0
      });
    }

    // DON'T auto-select first available slot
  // Let user manually select
  this.selectedTimeInput = '';
  this.selectedStartTime = '';
  this.availabilityInfo = null;
  }

  /**
 * Handle time slot button selection
 */
selectTimeSlotButton(slot: TimeSlot) {
  if (!slot.available) return;
  
  // Set selected time
  this.selectedStartTime = slot.startTime;
  this.selectedTimeInput = slot.time.slice(0, 5); // "HH:MM"
  
  // Check availability for this slot
  const endTime = this.calculateEndTimeForSlot(slot.startTime);
  this.checkingAvailability = true;
  
  this.bookingService.checkAvailability(this.selectedDate, slot.startTime, endTime).subscribe({
    next: (response) => {
      this.availabilityInfo = response;
      this.checkingAvailability = false;
      
      if (!response.isAvailable) {
        alert('This slot is no longer available. Refreshing availability...');
        this.checkAllSlotsAvailability();
        this.selectedStartTime = '';
        this.selectedTimeInput = '';
      }
    },
    error: () => {
      this.checkingAvailability = false;
      alert('Error checking availability. Please try again.');
    }
  });
}

/**
 * Calculate end time for a single hour slot
 */
private calculateEndTimeForSlot(startTime: string): string {
  const [hours, minutes, seconds] = startTime.split(':').map(Number);
  const endHour = hours + 1;
  return `${endHour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

  onDateInputChange() {
  this.selectedDate = this.selectedDateInput;
  this.dateOptions.forEach(d => d.isSelected = d.dateString === this.selectedDate);
  
  // ✅ ADD THIS - Regenerate time slots when date changes
  this.generateTimeSlots();
  
  if (this.currentDateRoom) {
    this.signalrService.leaveDateRoom(this.currentDateRoom).catch(() => { });
  }
  this.currentDateRoom = this.selectedDate;
  this.signalrService.joinDateRoom(this.selectedDate).catch(() => { });
  this.selectedStartTime = '';
  this.selectedTimeInput = '';
  this.selectedDuration = '';
  this.availabilityInfo = null;
}


  onDurationChange() { }

  clearForm() {
    this.selectedDateInput = '';
    this.selectedDate = '';
    this.selectedTimeInput = '';
    this.selectedStartTime = '';
    this.selectedDuration = '';
    this.availabilityInfo = null;
    this.dateOptions.forEach(d => d.isSelected = false);
  }

  checkAllSlotsAvailability() {
  this.checkingAvailability = true;
  
  this.bookingService.checkDateAvailability(this.selectedDate).subscribe({
    next: (slots) => {
      // Update all time slots with server data
      this.timeSlots.forEach(slot => {
        const serverSlot = slots.find(s => s.startTime === slot.startTime);
        if (serverSlot) {
          slot.available = serverSlot.isAvailable;
          slot.availableCount = serverSlot.availableCount;
        }
      });
      this.checkingAvailability = false;
    },
    error: (error) => {
      console.error('Error checking date availability:', error);
      this.checkingAvailability = false;
    }
  });
}

  canProceedToDetails(): boolean {
    return !!(this.selectedDate && this.selectedStartTime && this.selectedDuration && this.availabilityInfo?.isAvailable);
  }

  proceedToDetails() {
    if (this.canProceedToDetails()) {
      this.checkAvailabilityBeforeProceeding();
    }
  }

  checkAvailabilityBeforeProceeding() {
    this.checkingAvailability = true;
    const endTime = this.calculateEndTime();
    this.bookingService.checkAvailability(this.selectedDate, this.selectedStartTime, endTime).subscribe({
      next: (response) => {
        this.availabilityInfo = response;
        this.checkingAvailability = false;
        if (response.isAvailable) {
          this.currentStep = 'details';
          this.stopAvailabilityPolling();
        } else {
          alert('Sorry, this time slot is no longer available. Please select another time.');
          this.checkAllSlotsAvailability();
        }
      },
      error: () => {
        this.checkingAvailability = false;
        alert('Error checking availability. Please try again.');
      }
    });
  }

  isContactFormValid(): boolean {
    return /^[0-9]{10,15}$/.test(this.customerPhone) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.customerEmail);
  }

  lockBooking() {
    if (!this.isContactFormValid()) return;
    this.lockingBooking = true;
    const endTime = this.calculateEndTime();
    const request: BookingRequest = {
      bookingDate: this.selectedDate,
      startTime: this.selectedStartTime,
      endTime: endTime,
      customerPhone: this.customerPhone,
      customerEmail: this.customerEmail,
      customerName: this.customerName || undefined
    };
    this.bookingService.lockBooking(request).subscribe({
      next: (response) => {
        this.lockedBooking = response;
        this.lockingBooking = false;
        this.currentStep = 'confirmation';
        this.startTimer(response.lockExpiryTime);
      },
      error: (error) => {
        this.lockingBooking = false;
        alert(error.error?.message || 'Failed to lock booking.');
      }
    });
  }

  confirmBooking() {
    if (!this.lockedBooking) return;
    this.confirmingBooking = true;
    const paymentRequest: PaymentRequest = {
      bookingId: this.lockedBooking.bookingId,
      amount: this.lockedBooking.totalPrice,
      currency: 'INR'
    };
    this.bookingService.createPaymentOrder(paymentRequest).subscribe({
      next: (paymentResponse) => {
        this.confirmingBooking = false;
        this.openRazorpayModal(paymentResponse);
      },
      error: () => {
        this.confirmingBooking = false;
        alert('Failed to initiate payment.');
      }
    });
  }

  openRazorpayModal(paymentResponse: PaymentResponse) {
    const options = {
      key: paymentResponse.razorpayKeyId,
      amount: paymentResponse.amountInPaise,
      currency: paymentResponse.currency,
      name: 'Velocity Badminton',
      description: paymentResponse.description,
      order_id: paymentResponse.orderId,
      prefill: {
        name: paymentResponse.customerName,
        email: paymentResponse.customerEmail,
        contact: paymentResponse.customerPhone
      },
      theme: { color: '#16a34a' },
      handler: (response: any) => this.verifyPaymentAndConfirm(response, paymentResponse.bookingId),
      modal: { ondismiss: () => alert('Payment cancelled.') }
    };
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  }

  verifyPaymentAndConfirm(razorpayResponse: any, bookingId: number) {
    const verificationRequest: PaymentVerificationRequest = {
      razorpayPaymentId: razorpayResponse.razorpay_payment_id,
      razorpayOrderId: razorpayResponse.razorpay_order_id,
      razorpaySignature: razorpayResponse.razorpay_signature,
      bookingId: bookingId
    };
    this.bookingService.verifyPayment(verificationRequest).subscribe({
      next: (result) => {
        if (result.success) {
          this.stopTimer();
          this.currentStep = 'success';
          this.confirmedBooking = {
            success: true,
            bookingId: this.lockedBooking!.bookingId,
            courtName: this.lockedBooking!.courtName,
            bookingDate: this.lockedBooking!.bookingDate,
            startTime: this.lockedBooking!.startTime,
            endTime: this.lockedBooking!.endTime,
            totalPrice: this.lockedBooking!.totalPrice,
            message: 'Booking confirmed!',
            formattedDate: this.getSelectedDateDisplay(),
            formattedTime: `${this.lockedBooking!.startTime} - ${this.lockedBooking!.endTime}`
          };
        }
      },
      error: () => alert('Payment verification failed.')
    });
  }

  startTimer(expiryTime: string) {
    this.timerSubscription = interval(1000).subscribe(() => {
      const expiry = new Date(expiryTime).getTime();
      const now = new Date().getTime();
      this.remainingSeconds = Math.floor((expiry - now) / 1000);
      if (this.remainingSeconds <= 0) {
        this.stopTimer();
        alert('Lock expired.');
        this.backToSelection();
      }
    });
  }

  stopTimer() {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
    }
  }

  stopAvailabilityPolling() {
    if (this.availabilityCheckSubscription) {
      this.availabilityCheckSubscription.unsubscribe();
    }
  }

  setupSignalRListeners() {
    const subs = [
      this.signalrService.availabilityChanged$.subscribe(() => {
        if (this.selectedDate && this.currentStep === 'selection') {
          this.checkAllSlotsAvailability();
        }
      }),
      this.signalrService.bookingLocked$.subscribe(data => {
        if (this.selectedDate === data.date && this.currentStep === 'selection') {
          this.checkAllSlotsAvailability();
        }
      }),
      this.signalrService.bookingConfirmed$.subscribe(data => {
        if (this.selectedDate === data.date && this.currentStep === 'selection') {
          this.checkAllSlotsAvailability();
        }
      }),
      this.signalrService.bookingCancelled$.subscribe(data => {
        if (this.selectedDate === data.date && this.currentStep === 'selection') {
          this.checkAllSlotsAvailability();
        }
      })
    ];
    this.signalrSubscriptions.push(...subs);
  }

  getMinutes(): string {
    return Math.floor(this.remainingSeconds / 60).toString().padStart(2, '0');
  }

  getSeconds(): string {
    return (this.remainingSeconds % 60).toString().padStart(2, '0');
  }

  getSelectedDateDisplay(): string {
    if (!this.selectedDate) return '';
    const date = new Date(this.selectedDate + 'T00:00:00');
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  getSelectedTimeDisplay(): string {
    if (!this.selectedStartTime) return '';
    const [hours] = this.selectedStartTime.split(':').map(Number);
    const endHour = hours + parseInt(this.selectedDuration || '0');
    const startAmPm = hours < 12 ? 'AM' : 'PM';
    const startDisplay = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
    const endAmPm = endHour < 12 ? 'AM' : 'PM';
    const endDisplay = endHour > 12 ? endHour - 12 : endHour === 0 ? 12 : endHour;
    return `${startDisplay}:00 ${startAmPm} - ${endDisplay}:00 ${endAmPm}`;
  }

  calculateEndTime(): string {
    if (!this.selectedStartTime) return '';
    const [hours, minutes, seconds] = this.selectedStartTime.split(':').map(Number);
    const endHour = hours + parseInt(this.selectedDuration);
    return `${endHour.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }

  calculateTotal(): number {
    return parseInt(this.selectedDuration || '0') * 300;
  }

  backToSelection() {
    this.currentStep = 'selection';
    this.stopTimer();
    this.lockedBooking = null;
    if (this.selectedDate) {
      this.checkAllSlotsAvailability();
    }
  }

  newBooking() {
    this.currentStep = 'selection';
    this.dateOptions.forEach(d => d.isSelected = false);
    this.selectedDate = '';
    this.selectedDateInput = '';
    this.selectedStartTime = '';
    this.selectedTimeInput = '';
    this.selectedDuration = '';
    this.customerPhone = '';
    this.customerEmail = '';
    this.customerName = '';
    this.lockedBooking = null;
    this.confirmedBooking = null;
    this.availabilityInfo = null;
  }
}
