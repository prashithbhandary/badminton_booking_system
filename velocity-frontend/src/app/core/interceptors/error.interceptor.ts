import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { NotificationService } from '../services/notification.service';
import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {

  constructor(
    private router: Router,
    private notification: NotificationService,
    private authService: AuthService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An unexpected error occurred';
        let shouldShowNotification = true;

        // Don't show notifications for 404 on content API (using fallback values)
        if (error.status === 404 && req.url.includes('/api/content/')) {
          shouldShowNotification = false;
        }

        // Don't show notifications for map search errors (handle them in component)
        if (req.url.includes('/api/map/search')) {
          shouldShowNotification = false;
        }

        if (error.error instanceof ErrorEvent) {
          // Client-side or network error
          errorMessage = `Network Error: ${error.error.message}`;
        } else {
          // Backend returned an unsuccessful response code
          switch (error.status) {
            case 0:
              errorMessage = 'Unable to connect to server. Please check your internet connection.';
              break;
            case 400:
              errorMessage = error.error?.message || 'Bad request. Please check your input.';
              break;
            case 401:
              errorMessage = 'Unauthorized. Please login again.';
              this.authService.logout();
              break;
            case 403:
              errorMessage = 'Access denied. You do not have permission to perform this action.';
              break;
            case 404:
              errorMessage = 'Resource not found.';
              break;
            case 409:
              errorMessage = error.error?.message || 'Conflict. The resource already exists or is in use.';
              break;
            case 422:
              errorMessage = error.error?.message || 'Validation failed. Please check your input.';
              break;
            case 500:
              errorMessage = 'Internal server error. Please try again later.';
              break;
            case 503:
              errorMessage = 'Service unavailable. Please try again later.';
              break;
            default:
              errorMessage = error.error?.message || `Error ${error.status}: ${error.statusText}`;
          }
        }

        // Show notification to user (except for expected 404s on content API)
        if (shouldShowNotification) {
          this.notification.error(errorMessage);
        }

        // Log to console in development (skip 404s on content endpoints and map search - these are expected/handled)
        const skipLogging = (error.status === 404 && req.url.includes('/api/content/')) || 
                           req.url.includes('/api/map/search');
        
        if (!environment.production && !skipLogging) {
          console.error('HTTP Error:', error);
        }

        // For map search, pass through the original error without modification
        if (req.url.includes('/api/map/search')) {
          return throwError(() => error);
        }

        // Re-throw the error for other endpoints
        return throwError(() => ({
          status: error.status,
          message: errorMessage,
          originalError: error
        }));
      })
    );
  }
}

