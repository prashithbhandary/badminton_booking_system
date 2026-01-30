import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CurrencyInrPipe } from '../../../../shared/pipes/currency-inr.pipe';
import { AdminCourtService, Court } from '../../../services/admin-court.service';

@Component({
  selector: 'app-court-list',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyInrPipe],
  template: `
    <div class="container-fluid p-3 p-md-4">
      <!-- Header -->
      <div class="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center mb-4 gap-3">
        <div>
          <h2 class="fw-bold mb-1">Court Management</h2>
          <p class="text-muted small mb-0">Manage badminton courts and pricing</p>
        </div>
        <button class="btn btn-primary" routerLink="/admin/courts/add">
          <i class="bi bi-plus-circle me-2"></i>Add New Court
        </button>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="text-muted mt-3">Loading courts...</p>
      </div>

      <!-- Error State -->
      <div *ngIf="error && !loading" class="alert alert-danger d-flex align-items-center" role="alert">
        <i class="bi bi-exclamation-triangle-fill me-2"></i>
        <div>{{ error }}</div>
      </div>

      <!-- Courts Grid -->
      <div *ngIf="!loading && !error && courts.length > 0" class="row g-3 g-md-4">
        <div *ngFor="let court of courts" class="col-12 col-sm-6 col-lg-4 col-xl-3">
          <div class="card h-100 shadow-sm" [class.opacity-75]="!court.isActive">
            <!-- Card Header -->
            <div class="card-header bg-white border-bottom d-flex justify-content-between align-items-center py-3">
              <h5 class="card-title mb-0 fw-bold">{{ court.courtName }}</h5>
              <span class="badge" [class.bg-success]="court.isActive" [class.bg-secondary]="!court.isActive">
                {{ court.isActive ? 'Active' : 'Inactive' }}
              </span>
            </div>

            <!-- Card Body -->
            <div class="card-body">
              <div class="d-flex flex-column gap-3">
                <!-- Price -->
                <div class="d-flex justify-content-between align-items-center">
                  <span class="text-muted small">Price per Hour</span>
                  <span class="fw-bold fs-5 text-primary">{{ court.pricePerHour | currencyInr }}</span>
                </div>

                <!-- Court ID -->
                <div class="d-flex justify-content-between align-items-center">
                  <span class="text-muted small">Court ID</span>
                  <span class="badge bg-light text-dark">#{{ court.courtId }}</span>
                </div>
              </div>
            </div>

            <!-- Card Footer -->
            <div class="card-footer bg-white border-top">
              <div class="d-flex gap-2">
                <button 
                  class="btn btn-sm btn-outline-primary flex-fill"
                  [routerLink]="['/admin/courts/edit', court.courtId]"
                  title="Edit Court">
                  <i class="bi bi-pencil me-1"></i>Edit
                </button>
                <button 
                  class="btn btn-sm flex-fill"
                  [class.btn-outline-success]="!court.isActive"
                  [class.btn-outline-warning]="court.isActive"
                  (click)="toggleStatus(court)"
                  [title]="court.isActive ? 'Deactivate Court' : 'Activate Court'">
                  <i class="bi" [class.bi-check-circle]="!court.isActive" [class.bi-pause-circle]="court.isActive"></i>
                  {{ court.isActive ? 'Deactivate' : 'Activate' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div *ngIf="!loading && !error && courts.length === 0" class="text-center py-5">
        <div class="card shadow-sm mx-auto" style="max-width: 500px;">
          <div class="card-body p-5">
            <i class="bi bi-grid-3x3 text-muted mb-3" style="font-size: 4rem;"></i>
            <h4 class="fw-bold mb-2">No Courts Available</h4>
            <p class="text-muted mb-4">Get started by adding your first badminton court</p>
            <button class="btn btn-primary" routerLink="/admin/courts/add">
              <i class="bi bi-plus-circle me-2"></i>Add Your First Court
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Custom card hover effect */
    .card {
      transition: all 0.3s ease;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
    }

    /* Smooth transitions for buttons */
    .btn {
      transition: all 0.2s ease;
    }
  `]
})
export class CourtListComponent implements OnInit {
  courts: Court[] = [];
  loading = false;
  error: string | null = null;

  constructor(private courtService: AdminCourtService) {}

  ngOnInit(): void {
    this.loadCourts();
  }

  loadCourts(): void {
    this.loading = true;
    this.error = null;
    
    this.courtService.getAllCourts().subscribe({
      next: (courts) => {
        this.courts = courts;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading courts:', err);
        this.error = 'Failed to load courts. Please try again.';
        this.loading = false;
      }
    });
  }

  toggleStatus(court: Court): void {
    if (!confirm(`Are you sure you want to ${court.isActive ? 'deactivate' : 'activate'} ${court.courtName}?`)) {
      return;
    }

    this.courtService.toggleCourtStatus(court.courtId).subscribe({
      next: (updatedCourt) => {
        court.isActive = updatedCourt.isActive;
      },
      error: (err) => {
        console.error('Error toggling court status:', err);
        alert('Failed to update court status. Please try again.');
      }
    });
  }
}

