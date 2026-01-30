import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { CourtsComponent } from './pages/courts/courts.component';
import { BookingComponent } from './pages/booking/booking.component';
import { MembershipComponent } from './pages/membership/membership.component';
import { CoachingComponent } from './pages/coaching/coaching.component';
import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AdminLoginComponent } from './admin/pages/login/admin-login.component';
import { AdminLayoutComponent } from './admin/layout/admin-layout/admin-layout.component';
import { AdminDashboardComponent } from './admin/pages/dashboard/admin-dashboard.component';
import { AuthGuard } from './core/guards/auth.guard';
import { NoAuthGuard } from './core/guards/no-auth.guard';
import { BookingListComponent } from './admin/pages/bookings/booking-list/booking-list.component';
import { BookingDetailsComponent } from './admin/pages/bookings/booking-details/booking-details.component';
import { BookingCalendarComponent } from './admin/pages/bookings/booking-calendar/booking-calendar.component';
import { CourtListComponent } from './admin/pages/courts/court-list/court-list.component';
import { CourtFormComponent } from './admin/pages/courts/court-form/court-form.component';
import { AdminListComponent } from './admin/pages/settings/admin-list/admin-list.component';
import { AdminFormComponent } from './admin/pages/settings/admin-form/admin-form.component';
import { SuperAdminGuard } from './core/guards/super-admin.guard';

export const routes: Routes = [
  // Public routes
  { path: '', component: HomeComponent },
  { path: 'courts', component: CourtsComponent },
  { path: 'booking', component: BookingComponent },
  { path: 'membership', component: MembershipComponent },
  { path: 'coaching', component: CoachingComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },

  // Admin routes
  {
    path: 'admin',
    children: [
      {
        path: 'login',
        component: AdminLoginComponent,
        canActivate: [NoAuthGuard]
      },
      {
        path: '',
        component: AdminLayoutComponent,
        canActivate: [AuthGuard],
        children: [
          {
            path: 'dashboard',
            component: AdminDashboardComponent
          },
          {
            path: 'bookings',
            children: [
              { path: '', component: BookingListComponent },
              { path: 'calendar', component: BookingCalendarComponent },
              { path: ':id', component: BookingDetailsComponent }
            ]
          },
          {
            path: 'courts',
            children: [
              { path: '', component: CourtListComponent },
              { path: 'add', component: CourtFormComponent },
              { path: 'edit/:id', component: CourtFormComponent }
            ]
          },
          {
            path: 'content',
            children: [
              { 
                path: 'gallery', 
                loadComponent: () => import('./admin/pages/content/gallery/gallery.component').then(m => m.GalleryComponent)
              },
              { 
                path: 'contact-hours', 
                loadComponent: () => import('./admin/pages/content/contact-hours/contact-hours.component').then(m => m.ContactHoursComponent)
              },
              { 
                path: 'testimonials', 
                loadComponent: () => import('./admin/pages/content/testimonials/testimonials.component').then(m => m.TestimonialsComponent)
              },
              { 
                path: 'social-footer', 
                loadComponent: () => import('./admin/pages/content/social-footer/social-footer.component').then(m => m.SocialFooterComponent)
              }
            ]
          },
          {
            path: 'settings',
            children: [
              {
                path: 'admins',
                canActivate: [SuperAdminGuard],
                children: [
                  { path: '', component: AdminListComponent },
                  { path: 'create', component: AdminFormComponent },
                  { path: ':id/edit', component: AdminFormComponent }
                ]
              }
            ]
          },
          {
            path: '',
            redirectTo: 'dashboard',
            pathMatch: 'full'
          }
        ]
      }
    ]
  },

  // Fallback
  { path: '**', redirectTo: '' }
];
