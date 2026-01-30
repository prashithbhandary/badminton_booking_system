import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AdminManagementService, Admin } from '../../../services/admin-management.service';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-admin-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container-fluid p-3 p-md-4">
      <!-- Access Denied -->
      <div *ngIf="!isSuperAdmin" class="alert alert-danger d-flex align-items-center" role="alert">
        <i class="bi bi-shield-x fs-3 me-3"></i>
        <div>
          <h5 class="alert-heading mb-1">Access Denied</h5>
          <p class="mb-0">Only SUPER_ADMIN users can access admin management.</p>
        </div>
      </div>

      <!-- Header -->
      <div *ngIf="isSuperAdmin" class="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 class="fw-bold mb-1">Admin Management</h2>
          <p class="text-muted small mb-0">Manage system administrators</p>
        </div>
        <button class="btn btn-primary" routerLink="/admin/settings/admins/create">
          <i class="bi bi-plus-circle me-2"></i>Add Admin
        </button>
      </div>

      <!-- Loading -->
      <div *ngIf="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>

      <!-- Error -->
      <div *ngIf="error" class="alert alert-danger" role="alert">
        <i class="bi bi-exclamation-triangle me-2"></i>{{ error }}
      </div>

      <!-- Admins Table -->
      <div class="card shadow-sm" *ngIf="!loading && isSuperAdmin">
        <div class="table-responsive">
          <table class="table table-hover mb-0">
            <thead class="table-light">
              <tr>
                <th>Username</th>
                <th>Full Name</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let admin of admins">
                <td class="fw-semibold">{{ admin.username }}</td>
                <td>{{ admin.fullName || '-' }}</td>
                <td>
                  <span class="badge" [class.bg-danger]="admin.role === 'SUPER_ADMIN'" 
                        [class.bg-primary]="admin.role === 'ADMIN'">
                    {{ admin.role }}
                  </span>
                </td>
                <td>
                  <span class="badge" [class.bg-success]="admin.isActive" 
                        [class.bg-secondary]="!admin.isActive">
                    {{ admin.isActive ? 'Active' : 'Inactive' }}
                  </span>
                </td>
                <td>{{ admin.lastLoginAt | date:'short' || 'Never' }}</td>
                <td>{{ admin.createdAt | date:'short' }}</td>
                <td>
                  <div class="btn-group btn-group-sm" role="group">
                    <button class="btn btn-outline-primary" 
                            [routerLink]="['/admin/settings/admins', admin.adminId, 'edit']"
                            title="Edit">
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn btn-outline-warning" 
                            (click)="changePassword(admin)"
                            title="Change Password">
                      <i class="bi bi-key"></i>
                    </button>
                    <button class="btn" 
                            [class.btn-outline-success]="!admin.isActive"
                            [class.btn-outline-secondary]="admin.isActive"
                            (click)="toggleStatus(admin)"
                            title="{{ admin.isActive ? 'Deactivate' : 'Activate' }}">
                      <i class="bi" [class.bi-check-circle]="!admin.isActive" 
                         [class.bi-x-circle]="admin.isActive"></i>
                    </button>
                    <button class="btn btn-outline-danger" 
                            (click)="deleteAdmin(admin)"
                            title="Delete">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div *ngIf="admins.length === 0" class="text-center py-5">
          <i class="bi bi-people fs-1 text-muted"></i>
          <p class="text-muted mt-3">No admins found</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .table th {
      font-weight: 600;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      border-bottom: 2px solid #dee2e6;
    }

    .badge {
      font-size: 0.75rem;
      padding: 0.35em 0.65em;
    }

    .btn-group-sm > .btn {
      padding: 0.25rem 0.5rem;
      font-size: 0.875rem;
    }
  `]
})
export class AdminListComponent implements OnInit {
  admins: Admin[] = [];
  loading = false;
  error: string | null = null;
  isSuperAdmin = false;

  constructor(
    private adminService: AdminManagementService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const admin = this.authService.getCurrentAdmin();
    this.isSuperAdmin = admin?.role === 'SUPER_ADMIN';
    
    if (!this.isSuperAdmin) {
      // Extra safety: redirect if not super admin
      this.router.navigate(['/admin/dashboard']);
      return;
    }
    
    this.loadAdmins();
  }

  loadAdmins() {
    this.loading = true;
    this.error = null;
    this.adminService.getAllAdmins().subscribe({
      next: (data) => {
        this.admins = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load admins';
        this.loading = false;
        console.error(err);
      }
    });
  }

  toggleStatus(admin: Admin) {
    const action = admin.isActive ? 'deactivate' : 'activate';
    if (confirm(`Are you sure you want to ${action} ${admin.username}?`)) {
      const request = admin.isActive 
        ? this.adminService.deactivateAdmin(admin.adminId)
        : this.adminService.activateAdmin(admin.adminId);

      request.subscribe({
        next: () => {
          admin.isActive = !admin.isActive;
        },
        error: (err) => {
          alert(`Failed to ${action} admin: ` + (err.error?.message || err.message));
        }
      });
    }
  }

  changePassword(admin: Admin) {
    const newPassword = prompt(`Enter new password for ${admin.username}:`);
    if (newPassword && newPassword.length >= 6) {
      this.adminService.changePassword(admin.adminId, newPassword).subscribe({
        next: () => {
          alert('Password changed successfully');
        },
        error: (err) => {
          alert('Failed to change password: ' + (err.error?.message || err.message));
        }
      });
    } else if (newPassword) {
      alert('Password must be at least 6 characters');
    }
  }

  deleteAdmin(admin: Admin) {
    if (confirm(`Are you sure you want to permanently delete ${admin.username}? This action cannot be undone.`)) {
      this.adminService.deleteAdmin(admin.adminId).subscribe({
        next: () => {
          this.admins = this.admins.filter(a => a.adminId !== admin.adminId);
          alert('Admin deleted successfully');
        },
        error: (err) => {
          alert('Failed to delete admin: ' + (err.error?.message || err.message));
        }
      });
    }
  }
}

