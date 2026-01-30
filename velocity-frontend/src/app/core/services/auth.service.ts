import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, interval } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { Admin, LoginRequest, LoginResponse } from '../models/admin.model';
import { StorageService } from './storage.service';
import { NotificationService } from './notification.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly API_URL = environment.apiUrl;
  private currentAdminSubject = new BehaviorSubject<Admin | null>(null);
  public currentAdmin$ = this.currentAdminSubject.asObservable();
  
  private tokenExpiryCheckInterval?: any;
  private readonly CHECK_INTERVAL = 60000; // Check every 1 minute
  private readonly WARNING_BEFORE_EXPIRY = 5 * 60 * 1000; // Warn 5 minutes before expiry
  private readonly REFRESH_BEFORE_EXPIRY = 10 * 60 * 1000; // Refresh 10 minutes before expiry
  private hasShownWarning = false; // Prevent multiple warnings

  constructor(
    private http: HttpClient,
    private router: Router,
    private storage: StorageService,
    private notification: NotificationService
  ) {
    this.loadAdminFromStorage();
    this.startTokenExpiryCheck();
  }

  /**
   * Admin login
   */
  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.API_URL}/admin/auth/login`, credentials)
      .pipe(
        tap(response => {
          this.setSession(response);
        })
      );
  }

  /**
   * Admin logout
   */
  logout(): void {
    this.stopTokenExpiryCheck();
    this.storage.removeToken();
    this.storage.removeRefreshToken();
    this.storage.remove('admin');
    this.currentAdminSubject.next(null);
    this.router.navigate(['/admin/login']);
  }

  /**
   * Check if admin is authenticated
   */
  isAuthenticated(): boolean {
    const token = this.storage.getToken();
    if (!token) return false;
    
    // Check if token is expired
    return !this.isTokenExpired(token);
  }

  /**
   * Get current admin
   */
  getCurrentAdmin(): Admin | null {
    return this.currentAdminSubject.value;
  }

  /**
   * Get authentication token
   */
  getToken(): string | null {
    return this.storage.getToken();
  }

  /**
   * Refresh authentication token
   */
  refreshToken(): Observable<LoginResponse> {
    const refreshToken = this.storage.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }
    
    return this.http.post<LoginResponse>(`${this.API_URL}/admin/auth/refresh`, { refreshToken })
      .pipe(
        tap(response => {
          if (response.success) {
            this.setSession(response);
            console.log('🔄 Token refreshed successfully');
          }
        })
      );
  }

  /**
   * Attempt to refresh token automatically
   */
  private attemptTokenRefresh(): void {
    const refreshToken = this.storage.getRefreshToken();
    if (!refreshToken) {
      console.warn('No refresh token available - logging out');
      this.logout();
      return;
    }

    console.log('🔄 Attempting automatic token refresh...');
    this.refreshToken().subscribe({
      next: (response) => {
        if (response.success) {
          console.log('✅ Token refreshed successfully');
          this.notification.success(
            'Your session has been automatically extended',
            'Session Extended',
            3000
          );
          this.hasShownWarning = false; // Reset warning flag
        } else {
          console.error('❌ Token refresh failed');
          this.notification.error(
            'Session expired. Please login again.',
            'Session Expired'
          );
          this.logout();
        }
      },
      error: (error) => {
        console.error('❌ Token refresh error:', error);
        this.notification.error(
          'Failed to refresh session. Please login again.',
          'Session Error'
        );
        this.logout();
      }
    });
  }

  /**
   * Set authentication session
   */
  private setSession(authResult: LoginResponse): void {
    if (authResult.token && authResult.admin) {
      this.storage.setToken(authResult.token);
      if (authResult.refreshToken) {
        this.storage.setRefreshToken(authResult.refreshToken);
      }
      this.storage.set('admin', JSON.stringify(authResult.admin));
      this.currentAdminSubject.next(authResult.admin);
      
      // Restart token expiry check with new token
      this.startTokenExpiryCheck();
      
      // Log token expiry info
      const expiryTime = this.getTokenExpiryTime();
      if (expiryTime) {
        console.log(`✅ Token expires at: ${expiryTime.toLocaleString()}`);
        console.log(`✅ Refresh token stored for automatic renewal`);
      }
    }
  }

  /**
   * Load admin from storage
   */
  private loadAdminFromStorage(): void {
    const adminData = this.storage.get('admin');
    if (adminData) {
      try {
        const admin = JSON.parse(adminData);
        this.currentAdminSubject.next(admin);
      } catch (error) {
        console.error('Error parsing admin data', error);
      }
    }
  }

  /**
   * Check if token is expired
   */
  private isTokenExpired(token: string): boolean {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const expiry = payload.exp * 1000; // Convert to milliseconds
      return Date.now() >= expiry;
    } catch (error) {
      return true;
    }
  }

  /**
   * Get token expiry time
   */
  getTokenExpiryTime(): Date | null {
    const token = this.storage.getToken();
    if (!token) return null;
    
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return new Date(payload.exp * 1000);
    } catch (error) {
      return null;
    }
  }

  /**
   * Get remaining time before token expires (in milliseconds)
   */
  getTimeUntilExpiry(): number | null {
    const expiryTime = this.getTokenExpiryTime();
    if (!expiryTime) return null;
    
    return expiryTime.getTime() - Date.now();
  }

  /**
   * Start periodic token expiry check
   */
  private startTokenExpiryCheck(): void {
    // Clear any existing interval
    if (this.tokenExpiryCheckInterval) {
      clearInterval(this.tokenExpiryCheckInterval);
    }

    // Check token expiry every minute
    this.tokenExpiryCheckInterval = setInterval(() => {
      const token = this.storage.getToken();
      if (!token) return;

      const timeUntilExpiry = this.getTimeUntilExpiry();
      if (timeUntilExpiry === null) return;

      // If token expired, try to refresh or logout
      if (timeUntilExpiry <= 0) {
        console.warn('⏰ Token expired - attempting refresh...');
        this.attemptTokenRefresh();
        return;
      }

      // If token expiring soon (10 minutes), auto-refresh
      if (timeUntilExpiry <= this.REFRESH_BEFORE_EXPIRY && timeUntilExpiry > this.WARNING_BEFORE_EXPIRY) {
        const minutesLeft = Math.ceil(timeUntilExpiry / 60000);
        console.log(`🔄 Auto-refreshing token (${minutesLeft} minutes until expiry)`);
        this.attemptTokenRefresh();
        return;
      }

      // If token expiring very soon (5 minutes), show warning
      if (timeUntilExpiry <= this.WARNING_BEFORE_EXPIRY && !this.hasShownWarning) {
        const minutesLeft = Math.ceil(timeUntilExpiry / 60000);
        console.warn(`⚠️ Token expiring in ${minutesLeft} minutes`);
        
        this.notification.warning(
          `Your session will expire in ${minutesLeft} minutes. Please save your work. The session will be auto-renewed.`,
          'Session Expiring Soon',
          10000
        );
        
        this.hasShownWarning = true; // Show warning only once
      }
    }, this.CHECK_INTERVAL);
  }

  /**
   * Stop token expiry check
   */
  private stopTokenExpiryCheck(): void {
    if (this.tokenExpiryCheckInterval) {
      clearInterval(this.tokenExpiryCheckInterval);
      this.tokenExpiryCheckInterval = undefined;
    }
  }
}

