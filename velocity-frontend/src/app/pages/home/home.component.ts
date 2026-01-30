import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DynamicContentComponent } from '../../shared/components/dynamic-content/dynamic-content.component';
import { ContactInfoComponent } from '../../shared/components/contact-info/contact-info.component';
import { OperatingHoursComponent } from '../../shared/components/operating-hours/operating-hours.component';
import { TestimonialsComponent } from '../../shared/components/testimonials/testimonials.component';
import { CTASectionComponent } from '../../shared/components/cta-section/cta-section.component';
import { GalleryService, GalleryImage } from '../../services/gallery.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, DynamicContentComponent, ContactInfoComponent, OperatingHoursComponent, TestimonialsComponent, CTASectionComponent],
  template: `
  <div style="padding-top: 72px;">
    
    <!-- Hero Section with Enhanced Design -->
<section class="hero-section bg-success text-white position-relative overflow-hidden">
  <!-- Animated Background Pattern -->
  <div class="hero-pattern position-absolute w-100 h-100"></div>
  
  <div class="container py-5 position-relative">
    <div class="row align-items-center min-vh-75">
      <div class="col-lg-6 mb-4 mb-lg-0">
        <span class="badge bg-white text-success mb-3 px-3 py-2">
          <app-dynamic-content contentKey="HOME_HERO_BADGE" fallbackText="⚡ Premium Badminton Experience"></app-dynamic-content>
        </span>
        <h1 class="display-3 fw-bold mb-4 lh-sm">
          <app-dynamic-content contentKey="HOME_HERO_TITLE" fallbackText="Book Your Court in "></app-dynamic-content><span class="text-warning"><app-dynamic-content contentKey="HOME_HERO_TITLE_HIGHLIGHT" fallbackText="30 Seconds"></app-dynamic-content></span>
        </h1>
        <p class="lead mb-4 opacity-90">
          <app-dynamic-content contentKey="HOME_HERO_DESCRIPTION" fallbackText="World-class badminton courts with real-time booking. Join 5000+ players who trust Velocity for their game."></app-dynamic-content>
        </p>
        <div class="d-flex flex-column flex-sm-row gap-3 mb-4">
          <a routerLink="/booking" class="btn btn-warning btn-lg px-5 shadow-lg">
            <span class="me-2">🏸</span> Book Court Now
          </a>
          <a href="#features" class="btn btn-outline-light btn-lg px-5">
            Learn More
          </a>
        </div>
        <!-- Trust Badges -->
        <div class="d-flex align-items-center gap-3 flex-wrap mt-4 opacity-75">
          <div class="d-flex align-items-center gap-2">
            <span class="text-warning">★★★★★</span>
            <small>4.9/5 Rating</small>
          </div>
          <div class="vr bg-white opacity-50 d-none d-sm-block"></div>
          <small>✓ Instant Confirmation</small>
          <div class="vr bg-white opacity-50 d-none d-sm-block"></div>
          <small>✓ Secure Payment</small>
        </div>
      </div>
      
      <!-- IMPROVED: Badminton Action Image -->
      <div class="col-lg-6">
        <div class="position-relative hero-image-container">
          <!-- Decorative Elements -->
          <div class="hero-decoration hero-decoration-1"></div>
          <div class="hero-decoration hero-decoration-2"></div>
          
          <!-- Main Image Container -->
          <div class="hero-image-wrapper">
            <img 
              *ngIf="heroImage?.imageUrl; else heroImagePlaceholder"
              [src]="heroImage!.imageUrl" 
              [alt]="heroImage!.altText || 'Badminton Players'" 
              class="img-fluid rounded-4 shadow-lg hero-main-image"
              (error)="handleHeroImageError($event)"
            >
            <ng-template #heroImagePlaceholder>
              <img 
                src="https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=800&q=80" 
                alt="Badminton Players" 
                class="img-fluid rounded-4 shadow-lg hero-main-image"
                (error)="handleHeroImageError($event)"
              >
            </ng-template>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    <!-- Statistics Bar -->
    <section class="py-4 bg-white border-bottom">
      <div class="container">
        <div class="row text-center g-4">
          <div class="col-6 col-md-3">
            <h3 class="fw-bold text-success mb-0 counter" data-target="5000">0</h3>
            <small class="text-muted">Happy Players</small>
          </div>
          <div class="col-6 col-md-3">
            <h3 class="fw-bold text-success mb-0 counter" data-target="10000">0</h3>
            <small class="text-muted">Courts Booked</small>
          </div>
          <div class="col-6 col-md-3">
            <h3 class="fw-bold text-success mb-0 counter" data-target="15">0</h3>
            <small class="text-muted">Premium Courts</small>
          </div>
          <div class="col-6 col-md-3">
            <h3 class="fw-bold text-success mb-0">4.9<span class="text-muted">/5</span></h3>
            <small class="text-muted">Average Rating</small>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="py-5 bg-light">
      <div class="container py-5">
        <div class="text-center mb-5">
          <h2 class="display-5 fw-bold mb-3">Everything you need</h2>
          <p class="lead text-muted">Everything you need for an exceptional badminton experience</p>
        </div>
        <div class="row g-4">
          <!-- Feature 1 -->
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="feature-icon bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <svg width="40" height="40" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/>
                  </svg>
                </div>
                <h4 class="fw-bold mb-3">Smart Booking</h4>
                <p class="text-muted mb-0">Real-time court availability and instant booking confirmation.</p>
              </div>
            </div>
          </div>

          <!-- Feature 2 -->
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="feature-icon bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <svg width="40" height="40" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                  </svg>
                </div>
                <h4 class="fw-bold mb-3">Community</h4>
                <p class="text-muted mb-0">Connect with badminton enthusiasts and find playing partners.</p>
              </div>
            </div>
          </div>

          <!-- Feature 3 -->
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="feature-icon bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <svg width="40" height="40" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <h4 class="fw-bold mb-3">Tournaments</h4>
                <p class="text-muted mb-0">Regular tournaments and competitive events for all skill levels.</p>
              </div>
            </div>
          </div>

          <!-- Feature 4 -->
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="feature-icon bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <svg width="40" height="40" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/>
                  </svg>
                </div>
                <h4 class="fw-bold mb-3">Expert Coaching</h4>
                <p class="text-muted mb-0">Learn from certified coaches with personalized training programs.</p>
              </div>
            </div>
          </div>

          <!-- Feature 5 -->
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="feature-icon bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <svg width="40" height="40" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z"/>
                  </svg>
                </div>
                <h4 class="fw-bold mb-3">Secure Payments</h4>
                <p class="text-muted mb-0">Multiple payment options including UPI, cards, and digital wallets.</p>
              </div>
            </div>
          </div>

          <!-- Feature 6 -->
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm hover-lift">
              <div class="card-body text-center p-4">
                <div class="feature-icon bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 80px; height: 80px;">
                  <svg width="40" height="40" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                  </svg>
                </div>
                <h4 class="fw-bold mb-3">Smart Reminders</h4>
                <p class="text-muted mb-0">Sync with your calendar and receive automated reminders.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section id="how-it-works" class="py-5 bg-white">
      <div class="container py-5">
        <div class="text-center mb-5">
          <h2 class="display-5 fw-bold mb-3">How It Works</h2>
          <p class="lead text-muted">Get started in four simple steps</p>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-3">
            <div class="text-center">
              <div class="step-number bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <span class="h3 mb-0">1</span>
              </div>
              <h5 class="fw-bold mb-3">Sign Up</h5>
              <p class="text-muted">Sign up and complete your profile in minutes</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="text-center">
              <div class="step-number bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <span class="h3 mb-0">2</span>
              </div>
              <h5 class="fw-bold mb-3">Find Courts</h5>
              <p class="text-muted">View available courts and check real-time availability</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="text-center">
              <div class="step-number bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <span class="h3 mb-0">3</span>
              </div>
              <h5 class="fw-bold mb-3">Book & Pay</h5>
              <p class="text-muted">Select your preferred time and confirm your booking</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3">
            <div class="text-center">
              <div class="step-number bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style="width: 60px; height: 60px;">
                <span class="h3 mb-0">4</span>
              </div>
              <h5 class="fw-bold mb-3">Play</h5>
              <p class="text-muted">Show up and enjoy your game with our premium facilities</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Coaching Programs -->
    <section id="coaching" class="py-5 bg-light">
      <div class="container py-5">
        <div class="text-center mb-5">
          <h2 class="display-5 fw-bold mb-3">Coaching Programs</h2>
          <p class="lead text-muted">Elevate your game with our expert coaching programs</p>
        </div>
        <div class="row g-4">
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm">
              <div class="card-body p-4">
                <div class="d-flex align-items-center mb-3">
                  <div class="bg-success bg-opacity-10 rounded p-2 me-3">
                    <svg width="32" height="32" fill="#16a34a" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                    </svg>
                  </div>
                  <h4 class="mb-0 fw-bold">Beginner</h4>
                </div>
                <p class="text-muted mb-4">Learn the fundamentals and master proper footwork techniques.</p>
                <ul class="list-unstyled mb-4">
                  <li class="mb-2"><span class="text-success me-2">✓</span>8 sessions per month</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Basic techniques</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Footwork training</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Group sessions</li>
                </ul>
                <div class="d-grid">
                  <a href="#" class="btn btn-outline-success">Learn More</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-success border-2 shadow">
              <div class="card-header bg-success text-white text-center py-3">
                <span class="badge bg-white text-success">POPULAR</span>
              </div>
              <div class="card-body p-4">
                <div class="d-flex align-items-center mb-3">
                  <div class="bg-success bg-opacity-10 rounded p-2 me-3">
                    <svg width="32" height="32" fill="#16a34a" viewBox="0 0 24 24">
                      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
                    </svg>
                  </div>
                  <h4 class="mb-0 fw-bold">Intermediate</h4>
                </div>
                <p class="text-muted mb-4">Improve your techniques and build consistency in your game.</p>
                <ul class="list-unstyled mb-4">
                  <li class="mb-2"><span class="text-success me-2">✓</span>12 sessions per month</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Advanced techniques</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Match strategies</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Semi-private sessions</li>
                </ul>
                <div class="d-grid">
                  <a href="#" class="btn btn-success">Learn More</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm">
              <div class="card-body p-4">
                <div class="d-flex align-items-center mb-3">
                  <div class="bg-success bg-opacity-10 rounded p-2 me-3">
                    <svg width="32" height="32" fill="#16a34a" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <h4 class="mb-0 fw-bold">Advanced</h4>
                </div>
                <p class="text-muted mb-4">Personalized strategy and tournament training for competitive players.</p>
                <ul class="list-unstyled mb-4">
                  <li class="mb-2"><span class="text-success me-2">✓</span>16 sessions per month</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Tournament prep</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Video analysis</li>
                  <li class="mb-2"><span class="text-success me-2">✓</span>Private coaching</li>
                </ul>
                <div class="d-grid">
                  <a href="#" class="btn btn-outline-success">Learn More</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Membership Plans -->
    <section id="membership" class="py-5 bg-white">
      <div class="container py-5">
        <div class="text-center mb-5">
          <h2 class="display-5 fw-bold mb-3">Membership Plans</h2>
          <p class="lead text-muted">Choose the perfect plan for your badminton journey</p>
        </div>
        <div class="row g-4 justify-content-center">
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm">
              <div class="card-body p-4 text-center">
                <h5 class="text-muted mb-3">BASIC</h5>
                <div class="mb-4">
                  <span class="display-4 fw-bold">₹999</span>
                  <span class="text-muted">/month</span>
                </div>
                <p class="text-muted mb-4">Perfect for casual players</p>
                <ul class="list-unstyled text-start mb-4">
                  <li class="mb-3"><span class="text-success me-2">✓</span>4 court bookings/month</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>Standard booking hours</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>Community access</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>Equipment rental included</li>
                </ul>
                <div class="d-grid">
                  <a href="#" class="btn btn-outline-success btn-lg">Choose Plan</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-success border-3 shadow-lg">
              <div class="card-header bg-success text-white text-center py-3">
                <span class="badge bg-white text-success">MOST POPULAR</span>
              </div>
              <div class="card-body p-4 text-center">
                <h5 class="text-muted mb-3">PREMIUM</h5>
                <div class="mb-4">
                  <span class="display-4 fw-bold">₹1999</span>
                  <span class="text-muted">/month</span>
                </div>
                <p class="text-muted mb-4">For serious enthusiasts</p>
                <ul class="list-unstyled text-start mb-4">
                  <li class="mb-3"><span class="text-success me-2">✓</span>12 court bookings/month</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>Extended booking hours</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>Priority court access</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>2 guest passes/month</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>10% coaching discount</li>
                </ul>
                <div class="d-grid">
                  <a href="#" class="btn btn-success btn-lg">Choose Plan</a>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card h-100 border-0 shadow-sm">
              <div class="card-body p-4 text-center">
                <h5 class="text-muted mb-3">ELITE</h5>
                <div class="mb-4">
                  <span class="display-4 fw-bold">₹3999</span>
                  <span class="text-muted">/month</span>
                </div>
                <p class="text-muted mb-4">For competitive players</p>
                <ul class="list-unstyled text-start mb-4">
                  <li class="mb-3"><span class="text-success me-2">✓</span>Unlimited bookings</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>24/7 court access</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>Private locker</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>5 guest passes/month</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>20% coaching discount</li>
                  <li class="mb-3"><span class="text-success me-2">✓</span>Tournament entry priority</li>
                </ul>
                <div class="d-grid">
                  <a href="#" class="btn btn-outline-success btn-lg">Choose Plan</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Gallery -->
    <section id="gallery" class="py-5 bg-light">
      <div class="container py-5">
        <div class="text-center mb-5">
          <h2 class="display-5 fw-bold mb-3">Our Facilities</h2>
          <p class="lead text-muted">World-class courts and amenities designed for champions</p>
        </div>
        <!-- Loading State -->
        <div *ngIf="isLoadingGallery" class="text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>

        <!-- Gallery Images -->
        <div *ngIf="!isLoadingGallery && galleryImages.length > 0" class="row g-4">
          <div *ngFor="let image of galleryImages" class="col-md-6 col-lg-4">
            <div class="card border-0 shadow-sm overflow-hidden h-100">
              <div class="ratio ratio-4x3">
                <img 
                  [src]="image.imageUrl" 
                  [alt]="image.altText || image.title || 'Gallery image'" 
                  class="card-img-top object-fit-cover"
                  style="object-fit: cover;"
                  (error)="handleImageError($event)">
              </div>
              <div class="card-body">
                <h5 class="fw-bold">{{ image.title || image.altText || 'Gallery Image' }}</h5>
                <p class="text-muted mb-0 small">{{ (image.description || 'Our facilities') }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div *ngIf="!isLoadingGallery && galleryImages.length === 0" class="row g-4">
          <div class="col-md-6 col-lg-4">
            <div class="card border-0 shadow-sm overflow-hidden">
              <div class="ratio ratio-4x3 bg-secondary bg-opacity-10">
                <div class="d-flex align-items-center justify-content-center">
                  <svg width="80" height="80" fill="#6c757d" opacity="0.3" viewBox="0 0 24 24">
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                  </svg>
                </div>
              </div>
              <div class="card-body">
                <h5 class="fw-bold">Premium Courts</h5>
                <p class="text-muted mb-0 small">State-of-the-art badminton courts</p>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card border-0 shadow-sm overflow-hidden">
              <div class="ratio ratio-4x3 bg-secondary bg-opacity-10">
                <div class="d-flex align-items-center justify-content-center">
                  <svg width="80" height="80" fill="#6c757d" opacity="0.3" viewBox="0 0 24 24">
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                  </svg>
                </div>
              </div>
              <div class="card-body">
                <h5 class="fw-bold">Training Area</h5>
                <p class="text-muted mb-0 small">Dedicated coaching zones</p>
              </div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4">
            <div class="card border-0 shadow-sm overflow-hidden">
              <div class="ratio ratio-4x3 bg-secondary bg-opacity-10">
                <div class="d-flex align-items-center justify-content-center">
                  <svg width="80" height="80" fill="#6c757d" opacity="0.3" viewBox="0 0 24 24">
                    <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
                  </svg>
                </div>
              </div>
              <div class="card-body">
                <h5 class="fw-bold">Locker Rooms</h5>
                <p class="text-muted mb-0 small">Modern changing facilities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section id="testimonials" class="py-5 bg-white">
      <div class="container py-5">
        <div class="text-center mb-5">
          <h2 class="display-5 fw-bold mb-3">What Our Players Say</h2>
          <p class="lead text-muted">Join thousands of satisfied players who trust Velocity</p>
        </div>
        <app-testimonials></app-testimonials>
      </div>
    </section>

    <!-- Operating Hours Section -->
<section class="py-5 bg-gradient-light">
  <div class="container py-5">
    <div class="row g-5 align-items-stretch">
      <!-- Left: Contact Info Card -->
      <div class="col-lg-5">
        <div class="card border-0 shadow-lg h-100 visit-card">
          <div class="card-body p-4 p-md-5">
            <div class="d-flex align-items-center mb-4">
              <div class="icon-circle bg-success bg-opacity-10 me-3">
                <svg width="32" height="32" fill="#16a34a" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
              </div>
              <h3 class="fw-bold mb-0">Visit Us</h3>
            </div>
            
            <!-- Address -->
            <div class="info-item mb-4">
              <div class="d-flex align-items-start">
                <div class="info-icon me-3">
                  <svg width="24" height="24" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div>
                  <h6 class="fw-bold text-muted mb-1">Address</h6>
                  <app-contact-info></app-contact-info>
                </div>
              </div>
            </div>
            
            <!-- Operating Hours -->
            <div class="info-item mb-4">
              <div class="d-flex align-items-start">
                <div class="info-icon me-3">
                  <svg width="24" height="24" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/>
                  </svg>
                </div>
                <div>
                  <h6 class="fw-bold text-muted mb-1">Operating Hours</h6>
                  <app-operating-hours></app-operating-hours>
                </div>
              </div>
            </div>
            
            <!-- Contact -->
            <div class="info-item mb-4">
              <div class="d-flex align-items-start">
                <div class="info-icon me-3">
                  <svg width="24" height="24" fill="#16a34a" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </div>
                <div>
                  <h6 class="fw-bold text-muted mb-1">Contact</h6>
                  <app-contact-info></app-contact-info>
                </div>
              </div>
            </div>
            
            <!-- CTA Button -->
            <div class="d-grid">
              <a href="https://maps.google.com" target="_blank" class="btn btn-success btn-lg">
                <svg width="20" height="20" fill="white" viewBox="0 0 24 24" class="me-2">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Right: Enhanced Map -->
      <div class="col-lg-7">
        <div class="map-container">
          <div class="map-header">
            <h5 class="fw-bold mb-0">📍 Find Us Here</h5>
            <span class="badge bg-success">Open Now</span>
          </div>
          <div class="map-wrapper">
            <!-- Replace with actual Google Maps embed URL -->
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5946!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDU4JzE3LjgiTiA3N8KwMzUnNDAuNiJF!5e0!3m2!1sen!2sin!4v1234567890"
              class="map-iframe"
              style="border:0;" 
              allowfullscreen="" 
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
          <!-- Map Features -->
          <div class="map-features">
            <div class="row g-3">
              <div class="col-6 col-md-4">
                <div class="feature-tag">
                  <svg width="16" height="16" fill="#16a34a" viewBox="0 0 24 24" class="me-1">
                    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
                  </svg>
                  Free Parking
                </div>
              </div>
              <div class="col-6 col-md-4">
                <div class="feature-tag">
                  <svg width="16" height="16" fill="#16a34a" viewBox="0 0 24 24" class="me-1">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  AC Courts
                </div>
              </div>
              <div class="col-6 col-md-4">
                <div class="feature-tag">
                  <svg width="16" height="16" fill="#16a34a" viewBox="0 0 24 24" class="me-1">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                  Locker Rooms
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

    <!-- FAQ Section -->
    <section class="py-5 bg-white">
      <div class="container py-5">
        <div class="text-center mb-5">
          <h2 class="display-5 fw-bold mb-3">Frequently Asked Questions</h2>
          <p class="lead text-muted">Everything you need to know</p>
        </div>
        <div class="row justify-content-center">
          <div class="col-lg-8">
            <div class="accordion" id="faqAccordion">
              <div class="accordion-item border-0 mb-3 shadow-sm">
                <h2 class="accordion-header">
                  <button class="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#faq1">
                    How do I book a court?
                  </button>
                </h2>
                <div id="faq1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    Simply select your date and time, provide your contact details, and make the payment. You'll receive instant confirmation!
                  </div>
                </div>
              </div>
              <div class="accordion-item border-0 mb-3 shadow-sm">
                <h2 class="accordion-header">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq2">
                    Can I cancel my booking?
                  </button>
                </h2>
                <div id="faq2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    Yes! Free cancellation up to 24 hours before your booking. Cancellations within 24 hours are subject to a 50% cancellation fee.
                  </div>
                </div>
              </div>
              <div class="accordion-item border-0 mb-3 shadow-sm">
                <h2 class="accordion-header">
                  <button class="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#faq3">
                    Do you provide equipment?
                  </button>
                </h2>
                <div id="faq3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                  <div class="accordion-body">
                    Yes, rackets and shuttlecocks are available for rent at ₹50 per session. Members get free equipment rental!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Final CTA -->
    <section class="py-5 bg-success text-white">
      <div class="container py-5 text-center">
        <h2 class="display-4 fw-bold mb-4">Ready to Play?</h2>
        <p class="lead mb-5">Join thousands of players who have already discovered the Velocity advantage</p>
        <a routerLink="/booking" class="btn btn-light btn-lg px-5 py-3">Book Your Court Now</a>
      </div>
    </section>

    <!-- CTA Section -->
    <app-cta-section></app-cta-section>

    <!-- WhatsApp Float Button -->
    <a href="https://wa.me/919876543210?text=Hi,%20I%20want%20to%20book%20a%20court" 
       class="whatsapp-float" 
       target="_blank"
       title="Chat on WhatsApp">
      <svg width="60" height="60" viewBox="0 0 60 60" fill="white">
        <path d="M30.667 11.334C20.08 11.334 11.5 19.914 11.5 30.5c0 3.533.963 6.84 2.632 9.673L11.5 48.667l8.833-2.573A19.099 19.099 0 0030.667 49.667c10.587 0 19.167-8.58 19.167-19.167s-8.58-19.166-19.167-19.166zm11.266 26.933c-.47 1.327-2.337 2.427-3.823 2.747-1.027.213-2.367.38-6.877-1.477-5.767-2.373-9.5-8.193-9.787-8.567-.28-.373-2.333-3.1-2.333-5.913 0-2.814 1.473-4.194 1.996-4.76.524-.567 1.144-.71 1.527-.71.383 0 .766.007 1.1.02.352.014.825-.133 1.29.983.47 1.124 1.61 3.937 1.75 4.22.14.284.233.614.047.987-.187.38-.28.614-.56.94-.28.327-.59.73-.843.98-.28.28-.574.586-.247 1.153.327.56 1.454 2.39 3.12 3.87 2.144 1.903 3.95 2.493 4.51 2.773.56.28.887.234 1.214-.14.327-.373 1.407-1.643 1.78-2.207.374-.56.754-.467 1.267-.28.514.187 3.26 1.537 3.82 1.817.56.28.934.42 1.074.653.14.234.14 1.354-.327 2.68z"/>
      </svg>
    </a>

    <!-- Scroll to Top Button -->
    <button class="scroll-top" id="scrollTop" (click)="scrollToTop()" [class.show]="showScrollTop">
      ↑
    </button>

  </div>
`,
styles: [`
  .hero-section {
    background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
  }
  
  /* Hero Pattern */
  .hero-pattern {
    background-image: 
      radial-gradient(circle at 20% 50%, rgba(255,255,255,.1) 1px, transparent 1px),
      radial-gradient(circle at 80% 80%, rgba(255,255,255,.1) 1px, transparent 1px);
    background-size: 50px 50px;
  }
  
  .min-vh-75 {
    min-height: 75vh;
  }
  
  /* Backdrop Blur */
  .backdrop-blur {
    backdrop-filter: blur(10px);
  }
  
  /* Button Styles */
  .btn-success {
    background-color: #16a34a;
    border-color: #16a34a;
    position: relative;
    overflow: hidden;
    transition: all 0.3s ease;
  }
  
  .btn-success:hover {
    background-color: #15803d;
    border-color: #15803d;
    transform: translateY(-2px);
  }
  
  /* FIX 1: Outline Buttons - Add visible border */
  .btn-outline-success {
    color: #16a34a;
    border: 2px solid #16a34a;
    background-color: transparent;
  }
  
  .btn-outline-success:hover {
    color: white;
    background-color: #16a34a;
    border-color: #16a34a;
  }
  
  .btn-warning {
    background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
    border: none;
    color: #000;
    font-weight: 600;
    position: relative;
    overflow: hidden;
  }
  
  .btn-warning:hover {
    background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
    transform: translateY(-2px);
    color: #000;
  }
  
  /* Colors */
  .bg-success {
    background-color: #16a34a !important;
  }
  
  .text-success {
    color: #16a34a !important;
  }
  
  .border-success {
    border-color: #16a34a !important;
  }
  
  /* FIX 2: FAQ Accordion Styling */
  .accordion-button {
    font-weight: 600;
    font-size: 1.1rem;
    color: #1f2937;
    background-color: #f9fafb;
    padding: 1.25rem 1.5rem;
  }
  
  .accordion-button:not(.collapsed) {
    background-color: #16a34a;
    color: white;
    box-shadow: none;
  }
  
  .accordion-button:focus {
    box-shadow: none;
    border-color: #16a34a;
  }
  
  .accordion-button::after {
    filter: brightness(0) invert(1);
  }
  
  .accordion-button:not(.collapsed)::after {
    filter: brightness(0) invert(1);
  }
  
  .accordion-body {
    padding: 1.5rem;
    background-color: white;
    font-size: 1rem;
    line-height: 1.7;
    color: #4b5563;
    border-top: 2px solid #e5e7eb;
  }
  
  .accordion-item {
    border-radius: 0.5rem !important;
    overflow: hidden;
  }
  
  /* Card Animations */
  .hover-lift {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }
  
  .hover-lift:hover {
    transform: translateY(-12px) scale(1.02);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important;
  }
  
  /* Feature Icon Animation */
  .feature-icon {
    transition: all 0.3s ease;
  }
  
  .card:hover .feature-icon {
    transform: rotateY(180deg) scale(1.1);
  }
  
  /* Step Number */
  .step-number {
    transition: transform 0.2s;
  }
  
  .step-number:hover {
    transform: scale(1.1);
  }
  
  /* FIX 3: Ensure SVG visibility */
  svg {
    display: block;
  }
  
  svg path {
    fill: currentColor;
  }
  
  /* WhatsApp Float */
  .whatsapp-float {
    position: fixed;
    width: 60px;
    height: 60px;
    bottom: 30px;
    right: 30px;
    background-color: #25d366;
    border-radius: 50%;
    box-shadow: 0 4px 12px rgba(37, 211, 102, 0.4);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    animation: pulse 2s infinite;
  }
  
  .whatsapp-float:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
  }
  
  .whatsapp-float svg {
    width: 35px;
    height: 35px;
  }
  
  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }
  
  /* Scroll to Top */
  .scroll-top {
    position: fixed;
    bottom: 100px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: #16a34a;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);
  }
  
  .scroll-top.show {
    opacity: 1;
    visibility: visible;
  }
  
  .scroll-top:hover {
    transform: translateY(-5px);
    box-shadow: 0 6px 20px rgba(22, 163, 74, 0.5);
  }
  
  /* FIX 4: Text Contrast Fixes */
  .badge.bg-white {
    color: #16a34a !important;
  }
  
  .text-dark {
    color: #1f2937 !important;
  }
  
  .text-muted {
    color: #6b7280 !important;
  }
  
  /* Ensure high contrast on colored backgrounds */
  .bg-success .text-white,
  .bg-success h1,
  .bg-success h2,
  .bg-success h3,
  .bg-success p,
  .bg-success .lead {
    color: white !important;
  }
  
  /* Smooth Scroll */
  html {
    scroll-behavior: smooth;
  }
  
  /* Mobile Optimizations */
  @media (max-width: 768px) {
    .whatsapp-float {
      width: 50px;
      height: 50px;
      bottom: 20px;
      right: 20px;
    }
    
    .whatsapp-float svg {
      width: 28px;
      height: 28px;
    }
    
    .scroll-top {
      width: 45px;
      height: 45px;
      bottom: 80px;
      right: 20px;
      font-size: 20px;
    }
    
    .accordion-button {
      font-size: 1rem;
      padding: 1rem;
    }
    
    .accordion-body {
      padding: 1rem;
      font-size: 0.95rem;
    }
  }

  /* Hero Image Styling */
.hero-image-container {
  position: relative;
  z-index: 1;
}

.hero-decoration {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  z-index: -1;
}

.hero-decoration-1 {
  width: 300px;
  height: 300px;
  top: -50px;
  right: -50px;
  animation: float 6s ease-in-out infinite;
}

.hero-decoration-2 {
  width: 200px;
  height: 200px;
  bottom: -30px;
  left: -30px;
  animation: float 4s ease-in-out infinite reverse;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.hero-image-wrapper {
  position: relative;
  animation: fadeInUp 1s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-main-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  border: 4px solid rgba(255, 255, 255, 0.2);
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.pulse-dot {
  width: 12px;
  height: 12px;
  background: #16a34a;
  border-radius: 50%;
  animation: pulse-ring 2s ease-out infinite;
}

@keyframes pulse-ring {
  0% {
    box-shadow: 0 0 0 0 rgba(22, 163, 74, 0.7);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(22, 163, 74, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(22, 163, 74, 0);
  }
}

/* Visit Card Styling */
.bg-gradient-light {
  background: linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%);
}

.visit-card {
  border-radius: 1.5rem;
  transition: transform 0.3s ease;
}

.visit-card:hover {
  transform: translateY(-5px);
}

.icon-circle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.info-item {
  padding-bottom: 1rem;
  border-bottom: 1px solid #e5e7eb;
}

.info-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.info-icon {
  width: 40px;
  height: 40px;
  background: #f0fdf4;
  border-radius: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* Map Container Styling */
.map-container {
  background: white;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.map-header {
  padding: 1.5rem;
  background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.map-wrapper {
  flex: 1;
  position: relative;
  min-height: 400px;
}

.map-iframe {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}

.map-features {
  padding: 1.5rem;
  background: #f9fafb;
  border-top: 2px solid #e5e7eb;
}

.feature-tag {
  background: white;
  padding: 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .hero-decoration {
    display: none;
  }
  
  .map-wrapper {
    min-height: 300px;
  }
  
  .info-item {
    margin-bottom: 1.5rem;
  }
}
`]
})
export class HomeComponent implements OnInit {
  showScrollTop = false;
  isYearly = false;
  galleryImages: GalleryImage[] = [];
  isLoadingGallery = false;
  heroImage: GalleryImage | null = null;
  isLoadingHero = false;

  constructor(private galleryService: GalleryService) {}

  ngOnInit() {
    // Listen to scroll events
    window.addEventListener('scroll', () => {
      this.showScrollTop = window.pageYOffset > 300;
    });
    
    // Load gallery images
    this.loadGalleryImages();
    
    // Load hero image
    this.loadHeroImage();
  }

  loadGalleryImages(): void {
    this.isLoadingGallery = true;
    // Fetch both GALLERY and FACILITY type images
    this.galleryService.getByType('GALLERY').subscribe({
      next: (images) => {
        // Also fetch FACILITY images
        this.galleryService.getByType('FACILITY').subscribe({
          next: (facilityImages) => {
            this.galleryImages = [...images, ...facilityImages]
              .filter(img => img.isActive)
              .sort((a, b) => a.displayOrder - b.displayOrder)
              .slice(0, 6); // Show max 6 images
            this.isLoadingGallery = false;
          },
          error: () => {
            this.galleryImages = images.filter(img => img.isActive)
              .sort((a, b) => a.displayOrder - b.displayOrder)
              .slice(0, 6);
            this.isLoadingGallery = false;
          }
        });
      },
      error: () => {
        this.isLoadingGallery = false;
      }
    });
  }

  loadHeroImage(): void {
    this.isLoadingHero = true;
    // Fetch HERO type images from gallery
    this.galleryService.getByType('HERO').subscribe({
      next: (images) => {
        // Get the first active hero image, sorted by display order
        const activeHeroImages = images
          .filter(img => img.isActive)
          .sort((a, b) => a.displayOrder - b.displayOrder);
        
        this.heroImage = activeHeroImages.length > 0 ? activeHeroImages[0] : null;
        this.isLoadingHero = false;
      },
      error: () => {
        // If no hero image found, use placeholder
        this.heroImage = null;
        this.isLoadingHero = false;
      }
    });
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  togglePlan(yearly: boolean) {
    this.isYearly = yearly;
  }

  handleImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img) {
      img.src = 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'300\'%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'%23f8f9fa\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' dominant-baseline=\'middle\' text-anchor=\'middle\' fill=\'%236c757d\' font-size=\'16\'%3EImage not found%3C/text%3E%3C/svg%3E';
    }
  }

  handleHeroImageError(event: Event): void {
    const img = event.target as HTMLImageElement;
    if (img) {
      img.src = 'https://via.placeholder.com/600x400/16a34a/ffffff?text=Badminton+Court';
    }
  }
}
