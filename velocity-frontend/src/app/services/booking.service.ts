import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AvailabilityResponse {
  isAvailable: boolean;
  availableCount: number;
  totalCourts: number;
  availableCourts: CourtAvailability[];
  message: string;
  bookedCount: number;
  availabilityPercentage: number;
}

export interface CourtAvailability {
  courtId: number;
  courtName: string;
  pricePerHour: number;
  formattedPrice: string;
}

export interface BookingRequest {
  bookingDate: string;  // YYYY-MM-DD
  startTime: string;    // HH:mm:ss
  endTime: string;      // HH:mm:ss
  customerPhone: string;
  customerEmail: string;
  customerName?: string;
}

export interface BookingResponse {
  bookingId: number;
  courtId: number;
  courtName: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  lockExpiryTime: string;
  message: string;
  remainingSeconds: number;
}

export interface BookingConfirmation {
  success: boolean;
  bookingId: number;
  courtName: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  totalPrice: number;
  message: string;
  formattedDate: string;
  formattedTime: string;
}

export interface PaymentRequest {
  bookingId: number;
  amount: number;
  currency: string;
}

export interface PaymentResponse {
  orderId: string;
  razorpayKeyId: string;
  bookingId: number;
  amount: number;
  currency: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  description: string;
  amountInPaise: number;
}

export interface PaymentVerificationRequest {
  razorpayPaymentId: string;
  razorpayOrderId: string;
  razorpaySignature: string;
  bookingId: number;
}

export interface TimeSlotAvailabilityDto {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  availableCount: number;
  displayTime: string;
}

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private apiUrl = 'http://localhost:62230/api/bookings'; // Update with your API URL

  constructor(private http: HttpClient) {}

  checkAvailability(date: string, startTime: string, endTime: string): Observable<AvailabilityResponse> {
    return this.http.get<AvailabilityResponse>(
      `${this.apiUrl}/availability?date=${date}&startTime=${startTime}&endTime=${endTime}`
    );
  }

  /**
 * Check availability for all time slots on a specific date (BATCH)
 */
checkDateAvailability(date: string): Observable<TimeSlotAvailabilityDto[]> {
  return this.http.get<TimeSlotAvailabilityDto[]>(`${this.apiUrl}/availability/date/${date}`);
}

  createPaymentOrder(request: PaymentRequest): Observable<PaymentResponse> {
  return this.http.post<PaymentResponse>(
    `${this.apiUrl.replace('/bookings', '')}/payment/create-order`,
    request
  );
}

verifyPayment(request: PaymentVerificationRequest): Observable<any> {
  return this.http.post(
    `${this.apiUrl.replace('/bookings', '')}/payment/verify`,
    request
  );
}

  lockBooking(request: BookingRequest): Observable<BookingResponse> {
    return this.http.post<BookingResponse>(`${this.apiUrl}/lock`, request);
  }

  confirmBooking(bookingId: number): Observable<BookingConfirmation> {
    return this.http.put<BookingConfirmation>(`${this.apiUrl}/${bookingId}/confirm`, {});
  }

  cancelBooking(bookingId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${bookingId}/cancel`);
  }
}
