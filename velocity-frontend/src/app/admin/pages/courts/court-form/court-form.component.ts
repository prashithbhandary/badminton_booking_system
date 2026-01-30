import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { AdminCourtService } from '../../../services/admin-court.service';

@Component({
  selector: 'app-court-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container-fluid p-3 p-md-4">
      <!-- Header -->
      <div class="mb-4">
        <button class="btn btn-link text-decoration-none p-0 mb-2" routerLink="/admin/courts">
          <i class="bi bi-arrow-left me-2"></i>Back to Courts
        </button>
        <h2 class="fw-bold mb-1">{{ isEditMode ? 'Edit Court' : 'Add New Court' }}</h2>
        <p class="text-muted small mb-0">{{ isEditMode ? 'Update court information' : 'Create a new badminton court' }}</p>
      </div>

      <!-- Form Card -->
      <div class="row">
        <div class="col-12 col-lg-8 col-xl-6">
          <div class="card shadow-sm">
            <div class="card-header bg-white border-bottom py-3">
              <h5 class="card-title mb-0 fw-semibold">Court Details</h5>
            </div>
            <div class="card-body p-4">
              <form (ngSubmit)="saveCourt()" #courtForm="ngForm">
                <!-- Court Name -->
                <div class="mb-4">
                  <label for="courtName" class="form-label fw-semibold">
                    Court Name <span class="text-danger">*</span>
                  </label>
                  <input 
                    type="text" 
                    class="form-control form-control-lg"
                    id="courtName" 
                    name="courtName"
                    [(ngModel)]="court.courtName"
                    required
                    placeholder="e.g., Court 1"
                    [disabled]="loading"
                    #courtNameInput="ngModel">
                  <div *ngIf="courtNameInput.invalid && courtNameInput.touched" class="invalid-feedback d-block">
                    <small *ngIf="courtNameInput.errors?.['required']">Court name is required</small>
                  </div>
                </div>

                <!-- Price per Hour -->
                <div class="mb-4">
                  <label for="pricePerHour" class="form-label fw-semibold">
                    Price per Hour (₹) <span class="text-danger">*</span>
                  </label>
                  <div class="input-group input-group-lg">
                    <span class="input-group-text">₹</span>
                    <input 
                      type="number" 
                      class="form-control"
                      id="pricePerHour" 
                      name="pricePerHour"
                      [(ngModel)]="court.pricePerHour"
                      required
                      min="0"
                      step="0.01"
                      placeholder="300.00"
                      [disabled]="loading"
                      #priceInput="ngModel">
                    <span class="input-group-text">.00</span>
                  </div>
                  <div *ngIf="priceInput.invalid && priceInput.touched" class="invalid-feedback d-block">
                    <small *ngIf="priceInput.errors?.['required']">Price is required</small>
                    <small *ngIf="priceInput.errors?.['min']">Price must be greater than 0</small>
                  </div>
                  <div class="form-text">
                    <i class="bi bi-info-circle me-1"></i>Set the hourly rate for this court
                  </div>
                </div>

                <!-- Active Status -->
                <div class="mb-4">
                  <div class="form-check form-switch">
                    <input 
                      class="form-check-input" 
                      type="checkbox" 
                      role="switch"
                      id="isActive"
                      name="isActive"
                      [(ngModel)]="court.isActive"
                      [disabled]="loading"
                      style="cursor: pointer;">
                    <label class="form-check-label fw-semibold" for="isActive" style="cursor: pointer;">
                      Court is Active
                    </label>
                  </div>
                  <div class="form-text ms-5">
                    <i class="bi bi-info-circle me-1"></i>Inactive courts will not be available for booking
                  </div>
                </div>

                <!-- Summary Card -->
                <div class="alert alert-info d-flex align-items-start" role="alert">
                  <i class="bi bi-info-circle-fill me-2 mt-1"></i>
                  <div>
                    <strong>Preview:</strong> {{ court.courtName || 'New Court' }} will be 
                    <span class="badge" [class.bg-success]="court.isActive" [class.bg-secondary]="!court.isActive">
                      {{ court.isActive ? 'Active' : 'Inactive' }}
                    </span>
                    at <strong>₹{{ court.pricePerHour }}/hour</strong>
                  </div>
                </div>

                <!-- Error Alert -->
                <div *ngIf="error" class="alert alert-danger d-flex align-items-center" role="alert">
                  <i class="bi bi-exclamation-triangle-fill me-2"></i>
                  <div>{{ error }}</div>
                </div>

                <!-- Form Actions -->
                <div class="d-flex gap-2 mt-4 pt-3 border-top">
                  <button 
                    type="button" 
                    class="btn btn-outline-secondary"
                    routerLink="/admin/courts"
                    [disabled]="loading">
                    <i class="bi bi-x-circle me-2"></i>Cancel
                  </button>
                  <button 
                    type="submit" 
                    class="btn btn-primary flex-fill"
                    [disabled]="loading || !courtForm.valid">
                    <span *ngIf="loading" class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    <i *ngIf="!loading && isEditMode" class="bi bi-check-circle me-2"></i>
                    <i *ngIf="!loading && !isEditMode" class="bi bi-plus-circle me-2"></i>
                    {{ loading ? 'Saving...' : (isEditMode ? 'Update Court' : 'Create Court') }}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Smooth transitions */
    .form-control, .form-check-input, .btn {
      transition: all 0.2s ease;
    }

    /* Large switch for better mobile UX */
    .form-check-input {
      width: 3rem;
      height: 1.5rem;
    }
  `]
})
export class CourtFormComponent implements OnInit {
  isEditMode = false;
  loading = false;
  courtId?: number;
  error: string | null = null;

  court = {
    courtName: '',
    pricePerHour: 300,
    isActive: true
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private courtService: AdminCourtService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.courtId = Number(id);
      this.loadCourt();
    }
  }

  loadCourt(): void {
    if (!this.courtId) return;

    this.loading = true;
    this.courtService.getCourtById(this.courtId).subscribe({
      next: (court) => {
        this.court = {
          courtName: court.courtName,
          pricePerHour: court.pricePerHour,
          isActive: court.isActive
        };
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading court:', err);
        this.error = 'Failed to load court data.';
        this.loading = false;
        alert('Failed to load court. Redirecting to court list.');
        this.router.navigate(['/admin/courts']);
      }
    });
  }

  saveCourt(): void {
    this.loading = true;
    this.error = null;

    if (this.isEditMode && this.courtId) {
      // Update existing court
      this.courtService.updateCourt(this.courtId, {
        courtName: this.court.courtName,
        pricePerHour: this.court.pricePerHour,
        isActive: this.court.isActive
      }).subscribe({
        next: () => {
          this.loading = false;
          alert('Court updated successfully!');
          this.router.navigate(['/admin/courts']);
        },
        error: (err) => {
          console.error('Error updating court:', err);
          this.error = err.error?.message || 'Failed to update court.';
          this.loading = false;
          alert(this.error);
        }
      });
    } else {
      // Create new court
      this.courtService.createCourt({
        courtName: this.court.courtName,
        pricePerHour: this.court.pricePerHour,
        isActive: this.court.isActive
      }).subscribe({
        next: () => {
          this.loading = false;
          alert('Court created successfully!');
          this.router.navigate(['/admin/courts']);
        },
        error: (err) => {
          console.error('Error creating court:', err);
          this.error = err.error?.message || 'Failed to create court.';
          this.loading = false;
          alert(this.error);
        }
      });
    }
  }
}

