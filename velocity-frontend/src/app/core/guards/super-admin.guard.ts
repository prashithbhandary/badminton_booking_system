import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const SuperAdminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isAuthenticated()) {
    router.navigate(['/admin/login']);
    return false;
  }

  const admin = authService.getCurrentAdmin();
  if (admin?.role === 'SUPER_ADMIN') {
    return true;
  }

  // Redirect to dashboard if not super admin
  router.navigate(['/admin/dashboard']);
  return false;
};

