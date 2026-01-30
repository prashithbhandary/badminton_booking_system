import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm">
      <div class="container">
        <!-- Logo -->
        <a class="navbar-brand d-flex align-items-center" routerLink="/">
          <div class="bg-success rounded d-flex align-items-center justify-content-center" style="width: 40px; height: 40px;">
            <span class="text-white fw-bold fs-5">V</span>
          </div>
          <span class="ms-2 fw-bold fs-4">Velocity</span>
        </a>

        <!-- Mobile Toggle -->
        <button 
          class="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          [attr.aria-expanded]="!isCollapsed"
          (click)="toggleCollapse()">
          <span class="navbar-toggler-icon"></span>
        </button>

        <!-- Nav Links -->
        <div class="collapse navbar-collapse" id="navbarNav" [class.show]="!isCollapsed">
          <ul class="navbar-nav mx-auto">
            <li class="nav-item">
              <a class="nav-link" routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/features">Features</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/coaching">Coaching</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/membership">Membership</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/contact">Contact</a>
            </li>
          </ul>

          <!-- Action Buttons -->
          <div class="d-flex gap-2">
            <button class="btn btn-outline-secondary">Sign In</button>
            <a routerLink="/booking" class="btn btn-success">Book Now</a>
          </div>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      backdrop-filter: blur(10px);
      background: rgba(255, 255, 255, 0.98) !important;
    }
    
    .nav-link {
      font-weight: 500;
      transition: color 0.2s;
    }
    
    .nav-link:hover,
    .nav-link.active {
      color: #198754 !important;
    }
  `]
})
export class HeaderComponent {
  isCollapsed = true;
  
  toggleCollapse() {
    this.isCollapsed = !this.isCollapsed;
  }
}
