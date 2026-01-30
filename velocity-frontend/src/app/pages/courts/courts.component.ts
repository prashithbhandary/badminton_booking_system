import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-courts',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="courts-page">
      <section class="page-header">
        <div class="container">
          <h1>Our Courts</h1>
          <p>World-class badminton courts designed for champions</p>
        </div>
      </section>
      
      <section class="courts-section">
        <div class="container">
          <div class="courts-grid">
            <div class="court-card">
              <div class="court-image">
                <img src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500&h=300&fit=crop" alt="Court 1" />
                <div class="court-status available">Available</div>
              </div>
              <div class="court-content">
                <h3>Court 1 - Premium</h3>
                <p class="court-location">Main Hall - Ground Floor</p>
                <p class="court-description">Professional grade court with excellent lighting and ventilation</p>
                <div class="court-amenities">
                  <span class="amenity">Air Conditioning</span>
                  <span class="amenity">Professional Lighting</span>
                  <span class="amenity">Sound System</span>
                  <span class="amenity">Seating Area</span>
                </div>
                <div class="court-pricing">
                  <span class="price">₹500/hour</span>
                </div>
                <button class="btn btn-primary">Book Now</button>
              </div>
            </div>
            
            <div class="court-card">
              <div class="court-image">
                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop" alt="Court 2" />
                <div class="court-status available">Available</div>
              </div>
              <div class="court-content">
                <h3>Court 2 - Standard</h3>
                <p class="court-location">Main Hall - Ground Floor</p>
                <p class="court-description">Standard court perfect for regular play and practice</p>
                <div class="court-amenities">
                  <span class="amenity">Air Conditioning</span>
                  <span class="amenity">Professional Lighting</span>
                  <span class="amenity">Seating Area</span>
                </div>
                <div class="court-pricing">
                  <span class="price">₹400/hour</span>
                </div>
                <button class="btn btn-primary">Book Now</button>
              </div>
            </div>
            
            <div class="court-card">
              <div class="court-image">
                <img src="https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500&h=300&fit=crop" alt="Court 3" />
                <div class="court-status available">Available</div>
              </div>
              <div class="court-content">
                <h3>Court 3 - Training</h3>
                <p class="court-location">Training Hall - First Floor</p>
                <p class="court-description">Dedicated training court with coaching equipment</p>
                <div class="court-amenities">
                  <span class="amenity">Air Conditioning</span>
                  <span class="amenity">Professional Lighting</span>
                  <span class="amenity">Training Equipment</span>
                  <span class="amenity">Mirror Wall</span>
                </div>
                <div class="court-pricing">
                  <span class="price">₹350/hour</span>
                </div>
                <button class="btn btn-primary">Book Now</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .courts-page {
      padding-top: 80px;
    }
    
    .page-header {
      background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
      color: var(--text-light);
      padding: var(--spacing-xxl) 0;
      text-align: center;
    }
    
    .page-header h1 {
      font-size: 3rem;
      margin-bottom: var(--spacing-lg);
    }
    
    .page-header p {
      font-size: 1.25rem;
      opacity: 0.9;
    }
    
    .courts-section {
      padding: var(--spacing-xxl) 0;
    }
    
    .courts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 25px;
      max-width: 100%;
      margin: 0 auto;
      width: 100%;
    }
    
    .court-card {
      background: var(--background-color);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-light);
      overflow: hidden;
      transition: all var(--transition-medium);
    }
    
    .court-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-heavy);
    }
    
    .court-image {
      position: relative;
      height: 250px;
      overflow: hidden;
    }
    
    .court-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .court-status {
      position: absolute;
      top: var(--spacing-md);
      right: var(--spacing-md);
      padding: var(--spacing-xs) var(--spacing-md);
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      font-weight: 600;
    }
    
    .court-status.available {
      background: var(--primary-color);
      color: var(--text-light);
    }
    
    .court-content {
      padding: var(--spacing-xl);
    }
    
    .court-content h3 {
      font-size: 1.5rem;
      margin-bottom: var(--spacing-sm);
      color: var(--text-primary);
    }
    
    .court-location {
      color: var(--primary-color);
      font-weight: 500;
      margin-bottom: var(--spacing-sm);
    }
    
    .court-description {
      color: var(--text-secondary);
      margin-bottom: var(--spacing-lg);
    }
    
    .court-amenities {
      display: flex;
      flex-wrap: wrap;
      gap: var(--spacing-sm);
      margin-bottom: var(--spacing-lg);
    }
    
    .amenity {
      background: var(--background-light);
      color: var(--text-primary);
      padding: var(--spacing-xs) var(--spacing-sm);
      border-radius: var(--radius-sm);
      font-size: 0.875rem;
      font-weight: 500;
    }
    
    .court-pricing {
      margin-bottom: var(--spacing-lg);
    }
    
    .price {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-color);
    }
    
    @media (max-width: 1024px) {
      .courts-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
    }
    
    @media (max-width: 768px) {
      .page-header h1 {
        font-size: 2.5rem;
      }
      
      .courts-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .court-content {
        padding: var(--spacing-lg);
      }
    }
  `]
})
export class CourtsComponent {}
