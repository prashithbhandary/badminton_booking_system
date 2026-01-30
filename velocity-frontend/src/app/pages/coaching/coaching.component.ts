import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-coaching',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="coaching-page">
      <section class="page-header">
        <div class="container">
          <h1>Coaching Programs</h1>
          <p>Elevate your game with our expert coaching programs</p>
        </div>
      </section>
      
      <section class="coaching-section">
        <div class="container">
          <div class="coaching-programs">
            <div class="program-card">
              <div class="program-level beginner">Beginner</div>
              <h3>Beginner Boost</h3>
              <p>Learn the fundamentals and master proper footwork techniques.</p>
              <ul>
                <li>Basic strokes and grips</li>
                <li>Footwork fundamentals</li>
                <li>Court positioning</li>
                <li>Equipment selection</li>
                <li>Rules and scoring</li>
              </ul>
              <div class="program-details">
                <div class="detail-item">
                  <span class="label">Duration:</span>
                  <span class="value">8 weeks</span>
                </div>
                <div class="detail-item">
                  <span class="label">Sessions:</span>
                  <span class="value">2 per week</span>
                </div>
                <div class="detail-item">
                  <span class="label">Duration:</span>
                  <span class="value">60 minutes</span>
                </div>
              </div>
              <div class="program-price">₹2,999/month</div>
              <button class="btn btn-primary">Join Program</button>
            </div>
            
            <div class="program-card featured">
              <div class="program-level intermediate">Intermediate</div>
              <h3>Intermediate Drive</h3>
              <p>Improve your techniques and build consistency in your game.</p>
              <ul>
                <li>Advanced stroke techniques</li>
                <li>Strategy and tactics</li>
                <li>Match preparation</li>
                <li>Mental game training</li>
                <li>Fitness conditioning</li>
              </ul>
              <div class="program-details">
                <div class="detail-item">
                  <span class="label">Duration:</span>
                  <span class="value">12 weeks</span>
                </div>
                <div class="detail-item">
                  <span class="label">Sessions:</span>
                  <span class="value">3 per week</span>
                </div>
                <div class="detail-item">
                  <span class="label">Duration:</span>
                  <span class="value">90 minutes</span>
                </div>
              </div>
              <div class="program-price">₹4,999/month</div>
              <button class="btn btn-primary">Join Program</button>
            </div>
            
            <div class="program-card">
              <div class="program-level advanced">Advanced</div>
              <h3>Pro Performance</h3>
              <p>Personalized strategy and tournament training for competitive players.</p>
              <ul>
                <li>Elite technique refinement</li>
                <li>Tournament strategies</li>
                <li>Physical conditioning</li>
                <li>Competition psychology</li>
                <li>Video analysis</li>
              </ul>
              <div class="program-details">
                <div class="detail-item">
                  <span class="label">Duration:</span>
                  <span class="value">16 weeks</span>
                </div>
                <div class="detail-item">
                  <span class="label">Sessions:</span>
                  <span class="value">4 per week</span>
                </div>
                <div class="detail-item">
                  <span class="label">Duration:</span>
                  <span class="value">120 minutes</span>
                </div>
              </div>
              <div class="program-price">₹7,999/month</div>
              <button class="btn btn-primary">Join Program</button>
            </div>
          </div>
          
          <div class="coaches-section">
            <h2>Meet Our Expert Coaches</h2>
            <div class="coaches-grid">
              <div class="coach-card">
                <div class="coach-image">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face" alt="Coach Rajesh" />
                </div>
                <div class="coach-info">
                  <h3>Rajesh Kumar</h3>
                  <p class="coach-title">Head Coach</p>
                  <p class="coach-experience">15+ years experience</p>
                  <p class="coach-specialization">Specializes in: Singles & Doubles Strategy</p>
                  <div class="coach-rating">
                    <span>★★★★★</span>
                    <span class="rating-text">4.9/5 (120 reviews)</span>
                  </div>
                </div>
              </div>
              
              <div class="coach-card">
                <div class="coach-image">
                  <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face" alt="Coach Priya" />
                </div>
                <div class="coach-info">
                  <h3>Priya Sharma</h3>
                  <p class="coach-title">Senior Coach</p>
                  <p class="coach-experience">12+ years experience</p>
                  <p class="coach-specialization">Specializes in: Footwork & Fitness</p>
                  <div class="coach-rating">
                    <span>★★★★★</span>
                    <span class="rating-text">4.8/5 (95 reviews)</span>
                  </div>
                </div>
              </div>
              
              <div class="coach-card">
                <div class="coach-image">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face" alt="Coach Amit" />
                </div>
                <div class="coach-info">
                  <h3>Amit Patel</h3>
                  <p class="coach-title">Technique Specialist</p>
                  <p class="coach-experience">10+ years experience</p>
                  <p class="coach-specialization">Specializes in: Stroke Technique</p>
                  <div class="coach-rating">
                    <span>★★★★★</span>
                    <span class="rating-text">4.9/5 (87 reviews)</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .coaching-page {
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
    
    .coaching-section {
      padding: var(--spacing-xxl) 0;
    }
    
    .coaching-programs {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 25px;
      margin-bottom: var(--spacing-xxl);
      max-width: 100%;
      margin-left: auto;
      margin-right: auto;
      width: 100%;
    }
    
    .program-card {
      background: var(--background-color);
      padding: var(--spacing-xxl);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-light);
      transition: all var(--transition-medium);
      position: relative;
    }
    
    .program-card.featured {
      border: 2px solid var(--accent-color);
      transform: scale(1.05);
    }
    
    .program-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-heavy);
    }
    
    .program-card.featured:hover {
      transform: scale(1.05) translateY(-8px);
    }
    
    .program-level {
      position: absolute;
      top: -10px;
      right: var(--spacing-lg);
      padding: var(--spacing-xs) var(--spacing-md);
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      font-weight: 600;
      text-transform: uppercase;
    }
    
    .program-level.beginner {
      background: var(--primary-color);
      color: var(--text-light);
    }
    
    .program-level.intermediate {
      background: var(--accent-color);
      color: var(--text-primary);
    }
    
    .program-level.advanced {
      background: var(--secondary-color);
      color: var(--text-light);
    }
    
    .program-card h3 {
      font-size: 1.5rem;
      margin-bottom: var(--spacing-md);
    }
    
    .program-card ul {
      list-style: none;
      padding: 0;
      margin: var(--spacing-lg) 0;
    }
    
    .program-card ul li {
      padding: var(--spacing-xs) 0;
      position: relative;
      padding-left: var(--spacing-lg);
    }
    
    .program-card ul li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: var(--primary-color);
      font-weight: 700;
    }
    
    .program-details {
      background: var(--background-light);
      padding: var(--spacing-lg);
      border-radius: var(--radius-md);
      margin: var(--spacing-lg) 0;
    }
    
    .detail-item {
      display: flex;
      justify-content: space-between;
      padding: var(--spacing-xs) 0;
    }
    
    .detail-item .label {
      color: var(--text-secondary);
    }
    
    .detail-item .value {
      font-weight: 600;
      color: var(--text-primary);
    }
    
    .program-price {
      font-size: 2rem;
      font-weight: 700;
      color: var(--primary-color);
      margin: var(--spacing-lg) 0;
      text-align: center;
    }
    
    .coaches-section {
      background: var(--background-light);
      padding: var(--spacing-xxl);
      border-radius: var(--radius-lg);
    }
    
    .coaches-section h2 {
      text-align: center;
      margin-bottom: var(--spacing-xxl);
      font-size: 2.5rem;
    }
    
    .coaches-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 25px;
      max-width: 100%;
      margin: 0 auto;
      width: 100%;
    }
    
    .coach-card {
      background: var(--background-color);
      padding: var(--spacing-xl);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-light);
      text-align: center;
      transition: all var(--transition-medium);
    }
    
    .coach-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-heavy);
    }
    
    .coach-image {
      width: 120px;
      height: 120px;
      margin: 0 auto var(--spacing-lg);
      border-radius: 50%;
      overflow: hidden;
    }
    
    .coach-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .coach-info h3 {
      font-size: 1.25rem;
      margin-bottom: var(--spacing-sm);
    }
    
    .coach-title {
      color: var(--primary-color);
      font-weight: 600;
      margin-bottom: var(--spacing-xs);
    }
    
    .coach-experience {
      color: var(--text-secondary);
      font-size: 0.875rem;
      margin-bottom: var(--spacing-sm);
    }
    
    .coach-specialization {
      color: var(--text-secondary);
      font-size: 0.875rem;
      margin-bottom: var(--spacing-md);
    }
    
    .coach-rating {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-xs);
    }
    
    .coach-rating span:first-child {
      color: var(--accent-color);
      font-size: 1.25rem;
    }
    
    .rating-text {
      color: var(--text-secondary);
      font-size: 0.875rem;
    }
    
    @media (max-width: 1024px) {
      .coaching-programs {
        grid-template-columns: repeat(2, 1fr);
        gap: 22px;
      }
      
      .coaches-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 22px;
      }
    }
    
    @media (max-width: 768px) {
      .page-header h1 {
        font-size: 2.5rem;
      }
      
      .coaching-programs {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .coaches-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .program-card {
        padding: var(--spacing-lg);
        margin-bottom: 20px;
      }
      
      .coach-card {
        padding: var(--spacing-lg);
      }
      
      .program-card.featured {
        transform: none;
      }
      
      .program-card.featured:hover {
        transform: translateY(-8px);
      }
    }
  `]
})
export class CoachingComponent {}
