import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

export interface Notification {
  id?: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  title?: string;
  duration?: number;
  closable?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new Subject<Notification>();
  public notification$ = this.notificationSubject.asObservable();

  constructor() {}

  /**
   * Show success notification
   */
  success(message: string, title: string = 'Success', duration: number = 5000): void {
    this.show({
      type: 'success',
      message,
      title,
      duration,
      closable: true
    });
  }

  /**
   * Show error notification
   */
  error(message: string, title: string = 'Error', duration: number = 7000): void {
    this.show({
      type: 'error',
      message,
      title,
      duration,
      closable: true
    });
  }

  /**
   * Show warning notification
   */
  warning(message: string, title: string = 'Warning', duration: number = 5000): void {
    this.show({
      type: 'warning',
      message,
      title,
      duration,
      closable: true
    });
  }

  /**
   * Show info notification
   */
  info(message: string, title: string = 'Info', duration: number = 5000): void {
    this.show({
      type: 'info',
      message,
      title,
      duration,
      closable: true
    });
  }

  /**
   * Show custom notification
   */
  show(notification: Notification): void {
    notification.id = this.generateId();
    this.notificationSubject.next(notification);
  }

  /**
   * Convenience method for simple notifications
   */
  showNotification(message: string, type: 'success' | 'error' | 'warning' | 'info'): void {
    switch (type) {
      case 'success':
        this.success(message);
        break;
      case 'error':
        this.error(message);
        break;
      case 'warning':
        this.warning(message);
        break;
      case 'info':
        this.info(message);
        break;
    }
  }

  /**
   * Generate unique ID for notification
   */
  private generateId(): string {
    return `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}

