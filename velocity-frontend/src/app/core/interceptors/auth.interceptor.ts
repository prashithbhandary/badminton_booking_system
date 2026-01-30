import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { environment } from '../../../environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Get the auth token from the service
    const authToken = this.authService.getToken();

    // Only add token to API requests that require authentication
    // Public endpoints (like /api/content/, /api/gallery/) don't need tokens
    if (authToken && req.url.startsWith(environment.apiUrl)) {
      // Check if this is a public endpoint that doesn't require auth
      const isPublicEndpoint = req.url.includes('/api/content/') || 
                               req.url.includes('/api/gallery/') ||
                               req.url.includes('/api/courts/') ||
                               req.url.includes('/api/bookings/availability');
      
      // Only add token for protected endpoints
      if (!isPublicEndpoint) {
        // Clone the request and add authorization header
        const authReq = req.clone({
          setHeaders: {
            Authorization: `Bearer ${authToken}`
          }
        });
        return next.handle(authReq);
      }
    }

    // Pass through the request without modification (public endpoints or no token)
    return next.handle(req);
  }
}

