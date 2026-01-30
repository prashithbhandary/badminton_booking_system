import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-membership',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="membership-page">
      <section class="page-header">
        <div class="container">
          <h1>Membership Plans</h1>
          <p>Choose the perfect plan for your badminton journey</p>
        </div>
      </section>
      
      <section class="membership-section">
        <div class="container">
          <div class="membership-toggle">
            <button class="toggle-btn" [class.active]="!isYearly" (click)="togglePlan(false)" style="padding-right: 5px;">Monthly</button>
            <button class="toggle-btn" [class.active]="isYearly" (click)="togglePlan(true)">Yearly</button>
          </div>
          
          <div class="membership-plans">
            <div class="plan-card">
              <h3>Basic</h3>
              <div class="plan-price">
                <span class="currency">₹</span>
                <span class="amount">0</span>
                <span class="period">/session</span>
              </div>
              <p>Pay per session with standard rates</p>
              <ul>
                <li>Standard court rates</li>
                <li>Basic booking features</li>
                <li>Email support</li>
                <li>Mobile app access</li>
              </ul>
              <button class="btn btn-outline">Get Started</button>
            </div>
            
            <div class="plan-card">
              <h3>Silver</h3>
              <div class="plan-price">
                <span class="currency">₹</span>
                <span class="amount">{{isYearly ? '2,999' : '299'}}</span>
                <span class="period">/{{isYearly ? 'year' : 'month'}}</span>
              </div>
              <p>10% off all bookings + priority slots</p>
              <ul>
                <li>10% discount on all bookings</li>
                <li>24-hour priority booking</li>
                <li>Phone support</li>
                <li>Basic analytics</li>
                <li>Free cancellation</li>
              </ul>
              <button class="btn btn-primary">Choose Plan</button>
            </div>
            
            <div class="plan-card featured">
              <div class="popular-badge">Most Popular</div>
              <h3>Gold</h3>
              <div class="plan-price">
                <span class="currency">₹</span>
                <span class="amount">{{isYearly ? '5,999' : '599'}}</span>
                <span class="period">/{{isYearly ? 'year' : 'month'}}</span>
              </div>
              <p>Unlimited bookings + 2 free coaching sessions</p>
              <ul>
                <li>20% discount on all bookings</li>
                <li>48-hour priority booking</li>
                <li>2 free coaching sessions</li>
                <li>Tournament access</li>
                <li>Advanced analytics</li>
                <li>Priority support</li>
              </ul>
              <button class="btn btn-primary">Choose Plan</button>
            </div>
            
            <div class="plan-card">
              <h3>Elite</h3>
              <div class="plan-price">
                <span class="currency">₹</span>
                <span class="amount">{{isYearly ? '9,999' : '999'}}</span>
                <span class="period">/{{isYearly ? 'year' : 'month'}}</span>
              </div>
              <p>VIP support + unlimited coaching + tournaments</p>
              <ul>
                <li>30% discount on all bookings</li>
                <li>72-hour priority booking</li>
                <li>Unlimited coaching sessions</li>
                <li>VIP tournament access</li>
                <li>Merchandise discounts</li>
                <li>Personal concierge</li>
                <li>Exclusive events</li>
              </ul>
              <button class="btn btn-accent">Choose Plan</button>
            </div>
          </div>
          
          <div class="membership-benefits">
            <h2>Why Choose Velocity Membership?</h2>
            <div class="benefits-grid">
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <h3>Priority Booking</h3>
                <p>Get early access to court bookings before they're available to the public.</p>
              </div>
              
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 1V23M17 5H9.5C8.11929 5 7 6.11929 7 7.5S8.11929 10 9.5 10H14.5C15.8807 10 17 11.1193 17 12.5S15.8807 15 14.5 15H9" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <h3>Exclusive Discounts</h3>
                <p>Save money on every booking with our member-exclusive discount rates.</p>
              </div>
              
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <h3>Free Coaching</h3>
                <p>Access to complimentary coaching sessions to improve your game.</p>
              </div>
              
              <div class="benefit-item">
                <div class="benefit-icon">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" stroke-width="2"/>
                    <circle cx="8.5" cy="7" r="4" stroke="currentColor" stroke-width="2"/>
                    <path d="M20 8V14" stroke="currentColor" stroke-width="2"/>
                    <path d="M23 11H17" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <h3>Community Access</h3>
                <p>Join exclusive tournaments, events, and connect with fellow players.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .membership-page {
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
    
    .membership-section {
      padding: var(--spacing-xxl) 0;
    }
    
    .membership-toggle {
      display: flex;
      justify-content: center;
      margin-bottom: var(--spacing-xxl);
      background: var(--background-color);
      border-radius: var(--radius-lg);
      padding: var(--spacing-xs);
      max-width: 300px;
      margin-left: auto;
      margin-right: auto;
      gap: 8px;
    }
    
    .toggle-btn {
      flex: 1;
      padding: var(--spacing-sm) var(--spacing-lg);
      border: 2px solid var(--border-color);
      background: transparent;
      border-radius: var(--radius-md);
      font-weight: 500;
      cursor: pointer;
      transition: all var(--transition-fast);
      color: var(--text-secondary);
    }
    
    .toggle-btn:hover {
      border-color: var(--primary-color);
      color: var(--primary-color);
    }
    
    .toggle-btn.active {
      background: var(--primary-color);
      color: var(--text-light);
      border-color: var(--primary-color);
    }
    
    .membership-plans {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 20px;
      margin-bottom: var(--spacing-xxl);
      max-width: 100%;
      margin-left: auto;
      margin-right: auto;
      width: 100%;
    }
    
    .plan-card {
      background: var(--background-color);
      padding: var(--spacing-xxl);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-light);
      transition: all var(--transition-medium);
      text-align: center;
      position: relative;
    }
    
    .plan-card.featured {
      border: 2px solid var(--accent-color);
      transform: scale(1.05);
    }
    
    .plan-card:hover {
      transform: translateY(-8px);
      box-shadow: var(--shadow-heavy);
    }
    
    .plan-card.featured:hover {
      transform: scale(1.05) translateY(-8px);
    }
    
    .popular-badge {
      position: absolute;
      top: -10px;
      left: 50%;
      transform: translateX(-50%);
      background: var(--accent-color);
      color: var(--text-primary);
      padding: var(--spacing-xs) var(--spacing-lg);
      border-radius: var(--radius-md);
      font-size: 0.875rem;
      font-weight: 600;
    }
    
    .plan-card h3 {
      font-size: 1.5rem;
      margin-bottom: var(--spacing-md);
    }
    
    .plan-price {
      margin: var(--spacing-lg) 0;
    }
    
    .plan-price .currency {
      font-size: 1.5rem;
      vertical-align: top;
    }
    
    .plan-price .amount {
      font-size: 3rem;
      font-weight: 700;
      color: var(--primary-color);
    }
    
    .plan-price .period {
      font-size: 1rem;
      color: var(--text-secondary);
    }
    
    .plan-card ul {
      list-style: none;
      padding: 0;
      margin: var(--spacing-lg) 0;
      text-align: left;
    }
    
    .plan-card ul li {
      padding: var(--spacing-sm) 0;
      position: relative;
      padding-left: var(--spacing-lg);
    }
    
    .plan-card ul li::before {
      content: '✓';
      position: absolute;
      left: 0;
      color: var(--primary-color);
      font-weight: 700;
    }
    
    .membership-benefits {
      background: var(--background-light);
      padding: var(--spacing-xxl) 0;
      border-radius: var(--radius-lg);
    }
    
    .membership-benefits h2 {
      text-align: center;
      margin-bottom: var(--spacing-xxl);
      font-size: 2.5rem;
    }
    
    .benefits-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 25px;
      max-width: 100%;
      margin: 0 auto;
      width: 100%;
    }
    
    .benefit-item {
      text-align: center;
    }
    
    .benefit-icon {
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
    
    .benefit-item h3 {
      font-size: 1.25rem;
      margin-bottom: var(--spacing-md);
    }
    
    @media (max-width: 1024px) {
      .membership-plans {
        grid-template-columns: repeat(2, 1fr);
        gap: 22px;
      }
      
      .benefits-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 22px;
      }
    }
    
    @media (max-width: 768px) {
      .page-header h1 {
        font-size: 2.5rem;
      }
      
      .membership-plans {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .benefits-grid {
        grid-template-columns: 1fr;
        gap: 20px;
      }
      
      .plan-card {
        padding: var(--spacing-lg);
      }
      
      .plan-card.featured {
        transform: none;
      }
      
      .plan-card.featured:hover {
        transform: translateY(-8px);
      }
    }
  `]
})
export class MembershipComponent {
  isYearly = false;
  
  togglePlan(yearly: boolean) {
    this.isYearly = yearly;
  }
}
