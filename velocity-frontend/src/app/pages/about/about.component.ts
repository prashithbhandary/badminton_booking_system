import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DynamicContentComponent } from '../../shared/components/dynamic-content/dynamic-content.component';
import { ContentService, ContentItem } from '../../services/content.service';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, DynamicContentComponent],
  template: `
    <div class="about-page">
      <section class="page-header">
        <div class="container">
          <h1><app-dynamic-content contentKey="ABOUT_TITLE" fallbackText="About Velocity"></app-dynamic-content></h1>
          <p><app-dynamic-content contentKey="ABOUT_SUBTITLE" fallbackText="Your premier destination for badminton excellence"></app-dynamic-content></p>
        </div>
      </section>
      
      <section class="about-section">
        <div class="container">
          <div class="about-content">
            <div class="about-text">
              <h2><app-dynamic-content contentKey="ABOUT_STORY_TITLE" fallbackText="Our Story"></app-dynamic-content></h2>
              <p><app-dynamic-content contentKey="ABOUT_STORY_PARA1" fallbackText="Founded in 2020, Velocity has been at the forefront of revolutionizing badminton court booking and training. What started as a simple idea to make court booking more accessible has evolved into a comprehensive platform that serves thousands of badminton enthusiasts."></app-dynamic-content></p>
              <p><app-dynamic-content contentKey="ABOUT_STORY_PARA2" fallbackText="We believe that everyone deserves access to world-class facilities and expert coaching, regardless of their skill level. Our mission is to make badminton more accessible, enjoyable, and rewarding for players of all ages and abilities."></app-dynamic-content></p>
            </div>
            <div class="about-image">
              <img src="https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=400&fit=crop" alt="Velocity Badminton Court" />
            </div>
          </div>
        </div>
      </section>
      
      <section class="stats-section">
        <div class="container">
          <div class="stats-grid">
            <div class="stat-item">
              <div class="stat-number">5000+</div>
              <div class="stat-label">Happy Players</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">15000+</div>
              <div class="stat-label">Bookings Completed</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">50+</div>
              <div class="stat-label">Expert Coaches</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">100+</div>
              <div class="stat-label">Tournaments Hosted</div>
            </div>
          </div>
        </div>
      </section>
      
      <section class="values-section">
        <div class="container">
          <h2 class="text-center">Our Values</h2>
          <div class="values-grid">
            <div class="value-card">
              <div class="value-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <h3>Excellence</h3>
              <p>We strive for excellence in everything we do, from our facilities to our coaching programs.</p>
            </div>
            
            <div class="value-card">
              <div class="value-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" stroke-width="2"/>
                  <circle cx="8.5" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
                  <path d="M20 8V14" stroke="currentColor" stroke-width="2"/>
                  <path d="M23 11H17" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <h3>Community</h3>
              <p>We foster a strong community where players can connect, learn, and grow together.</p>
            </div>
            
            <div class="value-card">
              <div class="value-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <h3>Innovation</h3>
              <p>We continuously innovate to provide the best possible experience for our players.</p>
            </div>
            
            <div class="value-card">
              <div class="value-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22S2 13 2 6C2 4.34315 3.34315 3 5 3C6.65685 3 8 4.34315 8 6C8 7.65685 6.65685 9 5 9C3.34315 9 2 7.65685 2 6C2 13 12 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                  <path d="M12 22S22 13 22 6C22 4.34315 20.6569 3 19 3C17.3431 3 16 4.34315 16 6C16 7.65685 17.3431 9 19 9C20.6569 9 22 7.65685 22 6C22 13 12 22 12 22Z" stroke="currentColor" stroke-width="2"/>
                </svg>
              </div>
              <h3>Accessibility</h3>
              <p>We make badminton accessible to everyone, regardless of skill level or background.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .about-page {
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
    
    .about-section {
      padding: var(--spacing-xxl) 0;
    }
    
    .about-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--spacing-xxl);
      align-items: center;
      max-width: 100%;
      margin: 0 auto;
      width: 100%;
    }
    
    .about-text h2 {
      font-size: 2.5rem;
      margin-bottom: var(--spacing-lg);
      color: var(--text-primary);
    }
    
    .about-text p {
      font-size: 1.125rem;
      line-height: 1.8;
      margin-bottom: var(--spacing-lg);
      color: var(--text-secondary);
    }
    
    .about-image img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-medium);
    }
    
    .stats-section {
      background: var(--background-light);
      padding: var(--spacing-xxl) 0;
    }
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 25px;
      max-width: 100%;
      margin: 0 auto;
      width: 100%;
    }
    
    .stat-item {
      text-align: center;
      padding: var(--spacing-xl);
    }
    
    .stat-number {
      font-size: 3rem;
      font-weight: 800;
      color: var(--primary-color);
      margin-bottom: var(--spacing-sm);
    }
    
    .stat-label {
      font-size: 1.125rem;
      color: var(--text-secondary);
      font-weight: 500;
    }
    
    .values-section {
      padding: var(--spacing-xxl) 0;
    }
    
    .values-section h2 {
      font-size: 2.5rem;
      margin-bottom: var(--spacing-xxl);
    }
    
    .values-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 25px;
      max-width: 100%;
      margin: 0 auto;
      width: 100%;
    }
    
    .value-card {
      text-align: center;
      padding: var(--spacing-xl);
    }
    
    .value-icon {
      width: 80px;
      height: 80px;
      margin: 0 auto var(--spacing-lg);
      background: linear-gradient(135deg, var(--primary-color), var(--primary-light));
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--text-light);
    }
    
    .value-card h3 {
      font-size: 1.5rem;
      margin-bottom: var(--spacing-md);
      color: var(--text-primary);
    }
    
    .value-card p {
      color: var(--text-secondary);
      line-height: 1.6;
    }
    
    @media (max-width: 1024px) {
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 22px;
      }
      
      .values-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 22px;
      }
    }
    
    @media (max-width: 768px) {
      .page-header h1 {
        font-size: 2.5rem;
      }
      
      .about-content {
        grid-template-columns: 1fr;
        gap: var(--spacing-lg);
      }
      
      .about-text h2 {
        font-size: 2rem;
      }
      
      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
      }
      
      .values-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .stat-item {
        padding: var(--spacing-lg);
      }
      
      .value-card {
        padding: var(--spacing-lg);
      }
      
      .values-section h2 {
        font-size: 2rem;
      }
    }
  `]
})
export class AboutComponent implements OnInit {
  constructor(private contentService: ContentService) {}
  
  ngOnInit() {
    // Component initialized - dynamic content will load automatically
  }
}
