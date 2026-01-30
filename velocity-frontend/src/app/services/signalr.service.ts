import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { Subject } from 'rxjs';

export interface AvailabilityUpdate {
  date: string;
}

export interface BookingUpdate {
  date: string;
  courtId: number;
  courtName: string;
  timestamp: Date;
}

@Injectable({
  providedIn: 'root'
})
export class SignalrService {
  private hubConnection?: signalR.HubConnection;
  private connectionEstablished = false;

  // Observables for components to subscribe to
  public availabilityChanged$ = new Subject<AvailabilityUpdate>();
  public bookingLocked$ = new Subject<BookingUpdate>();
  public bookingConfirmed$ = new Subject<BookingUpdate>();
  public bookingCancelled$ = new Subject<BookingUpdate>();

  constructor() {}

  // Connect to SignalR Hub
  public startConnection(): Promise<void> {
    if (this.connectionEstablished) {
      return Promise.resolve();
    }

    const hubUrl = 'http://localhost:62230/bookingHub';
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(hubUrl, {
        skipNegotiation: false,
        transport: signalR.HttpTransportType.WebSockets
      })
      .withAutomaticReconnect() // Auto-reconnect if connection drops
      .configureLogging(signalR.LogLevel.Information)
      .build();

    // Set up event listeners
    this.setupEventListeners();

    return this.hubConnection
      .start()
      .then(() => {
        this.connectionEstablished = true;
        console.log('✅ SignalR Connected');
      })
      .catch(err => {
        console.error('❌ SignalR Connection Error:', err);
        throw err;
      });
  }

  // Stop connection
  public stopConnection(): Promise<void> {
    if (this.hubConnection) {
      return this.hubConnection.stop().then(() => {
        this.connectionEstablished = false;
        console.log('SignalR Disconnected');
      });
    }
    return Promise.resolve();
  }

  // Join a specific date room
  public joinDateRoom(date: string): Promise<void> {
    if (this.hubConnection && this.connectionEstablished) {
      return this.hubConnection.invoke('JoinDateRoom', date);
    }
    return Promise.reject('Not connected');
  }

  // Leave a date room
  public leaveDateRoom(date: string): Promise<void> {
    if (this.hubConnection && this.connectionEstablished) {
      return this.hubConnection.invoke('LeaveDateRoom', date);
    }
    return Promise.reject('Not connected');
  }

  // Set up event listeners
  private setupEventListeners(): void {
    if (!this.hubConnection) return;

    this.hubConnection.on('AvailabilityChanged', (data: AvailabilityUpdate) => {
      console.log('📢 Availability Changed:', data);
      this.availabilityChanged$.next(data);
    });

    this.hubConnection.on('BookingLocked', (data: BookingUpdate) => {
      console.log('🔒 Booking Locked:', data);
      this.bookingLocked$.next(data);
    });

    this.hubConnection.on('BookingConfirmed', (data: BookingUpdate) => {
      console.log('✅ Booking Confirmed:', data);
      this.bookingConfirmed$.next(data);
    });

    this.hubConnection.on('BookingCancelled', (data: BookingUpdate) => {
      console.log('❌ Booking Cancelled:', data);
      this.bookingCancelled$.next(data);
    });

    this.hubConnection.onreconnecting(error => {
      console.warn('⚠️ SignalR Reconnecting...', error);
    });

    this.hubConnection.onreconnected(connectionId => {
      console.log('✅ SignalR Reconnected:', connectionId);
    });

    this.hubConnection.onclose(error => {
      console.error('❌ SignalR Connection Closed:', error);
      this.connectionEstablished = false;
    });
  }

  public isConnected(): boolean {
    return this.connectionEstablished;
  }
}
