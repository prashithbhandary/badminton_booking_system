import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AdminManagementService, Admin } from '../../../services/admin-management.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-admin-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="container-fluid p-3 p-md-4">
      <div class="row justify-content-center">
        <div class="col-md-8 col-lg-6">
          <!-- Header -->
          <div class="d-flex align-items-center mb-4">
            <button class="btn btn-link text-decoration-none p-0 me-3" (click)="goBack()">
              <i class="bi bi-arrow-left fs-4"></i>
            </button>
            <div>
              <h2 class="fw-bold mb-1">{{ isEditMode ? 'Edit Admin' : 'Create Admin' }}</h2>
              <p class="text-muted small mb-0">{{ isEditMode ? 'Update admin details' : 'Add new administrator' }}</p>
            </div>
          </div>

          <!-- Form -->
          <div class="card shadow-sm">
            <div class="card-body p-4">
              <form [formGroup]="adminForm" (ngSubmit)="onSubmit()">
                <!-- Username -->
                <div class="mb-3">
                  <label class="form-label fw-semibold">Username <span class="text-danger">*</span></label>
                  <input type="text" class="form-control" formControlName="username" placeholder="Enter username">
                  <div class="form-text text-danger" 
                       *ngIf="adminForm.get('username')?.invalid && adminForm.get('username')?.touched">
                    Username is required (3-50 characters)
                  </div>
                </div>

                <!-- Password (Create only) -->
                <div class="mb-3" *ngIf="!isEditMode">
                  <label class="form-label fw-semibold">Password <span class="text-danger">*</span></label>
                  <input type="password" class="form-control" formControlName="password" placeholder="Enter password">
                  <div class="form-text text-danger" 
                       *ngIf="adminForm.get('password')?.invalid && adminForm.get('password')?.touched">
                    Password is required (minimum 6 characters)
                  </div>
                </div>

                <!-- Full Name -->
                <div class="mb-3">
                  <label class="form-label fw-semibold">Full Name</label>
                  <input type="text" class="form-control" formControlName="fullName" placeholder="Enter full name">
                </div>

                <!-- Role -->
                <div class="mb-4">
                  <label class="form-label fw-semibold">Role <span class="text-danger">*</span></label>
                  <select class="form-select" formControlName="role">
                    <option value="ADMIN">Admin</option>
                    <option value="SUPER_ADMIN">Super Admin</option>
                  </select>
                  <div class="form-text">
                    Super Admin has full access including admin management
                  </div>
                </div>

                <!-- Error Message -->
                <div class="alert alert-danger" role="alert" *ngIf="errorMessage">
                  <i class="bi bi-exclamation-triangle me-2"></i>{{ errorMessage }}
                </div>

                <!-- Actions -->
                <div class="d-flex gap-2">
                  <button type="submit" class="btn btn-primary" [disabled]="adminForm.invalid || loading">
                    <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!loading" class="bi" [class.bi-plus-circle]="!isEditMode" [class.bi-check-circle]="isEditMode" class="me-2"></i>
                    {{ isEditMode ? 'Update Admin' : 'Create Admin' }}
                  </button>
                  <button type="button" class="btn btn-outline-secondary" (click)="goBack()">
                    Cancel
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
    .form-label {
      font-size: 0.875rem;
      margin-bottom: 0.5rem;
    }

    .form-control, .form-select {
      border-radius: 0.375rem;
    }

    .card {
      border-radius: 1rem;
      border: none;
    }
  `]
})
export class AdminFormComponent implements OnInit {
  adminForm: FormGroup;
  isEditMode = false;
  adminId: number | null = null;
  loading = false;
  errorMessage: string | null = null;

  constructor(
    private fb: FormBuilder,
    private adminService: AdminManagementService,
    private router: Router,
    private route: ActivatedRoute,
    private authService: AuthService
  ) {
    this.adminForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      fullName: [''],
      role: ['ADMIN', Validators.required]
    });
  }

  ngOnInit() {
    // Check if user is SUPER_ADMIN
    const admin = this.authService.getCurrentAdmin();
    if (admin?.role !== 'SUPER_ADMIN') {
      this.router.navigate(['/admin/dashboard']);
      return;
    }

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.adminId = parseInt(id);
      this.adminForm.get('password')?.clearValidators();
      this.adminForm.get('password')?.updateValueAndValidity();
      this.loadAdmin();
    }
  }

  loadAdmin() {
    if (!this.adminId) return;

    this.loading = true;
    this.adminService.getAdminById(this.adminId).subscribe({
      next: (admin: Admin) => {
        this.adminForm.patchValue({
          username: admin.username,
          fullName: admin.fullName,
          role: admin.role
        });
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load admin';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onSubmit() {
    if (this.adminForm.invalid) return;

    this.loading = true;
    this.errorMessage = null;

    const request = this.adminForm.value;

    const operation = this.isEditMode && this.adminId
      ? this.adminService.updateAdmin(this.adminId, request)
      : this.adminService.createAdmin(request);

    operation.subscribe({
      next: () => {
        this.router.navigate(['/admin/settings/admins']);
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'Operation failed';
        this.loading = false;
      }
    });
  }

  goBack() {
    this.router.navigate(['/admin/settings/admins']);
  }
}

