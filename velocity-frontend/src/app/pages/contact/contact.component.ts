import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DynamicContentComponent } from '../../shared/components/dynamic-content/dynamic-content.component';
import { ContactInfoComponent } from '../../shared/components/contact-info/contact-info.component';
import { OperatingHoursComponent } from '../../shared/components/operating-hours/operating-hours.component';
import { MapComponent } from '../../shared/components/map/map.component';
import { ContentService, ContentItem } from '../../services/content.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, DynamicContentComponent, ContactInfoComponent, OperatingHoursComponent, MapComponent],
  template: `
    <div class="contact-page">
      <section class="page-header">
        <div class="container">
          <h1><app-dynamic-content contentKey="CONTACT_TITLE" fallbackText="Contact Us"></app-dynamic-content></h1>
          <p><app-dynamic-content contentKey="CONTACT_SUBTITLE" fallbackText="Get in touch with our team"></app-dynamic-content></p>
        </div>
      </section>
      
      <section class="contact-section">
        <div class="container">
          <div class="section-header text-center">
            <h2>Get In <span class="highlight">Touch</span></h2>
            <p><app-dynamic-content contentKey="CONTACT_HEADER_DESC" fallbackText="Have questions? We'd love to hear from you."></app-dynamic-content></p>
          </div>
          <div class="contact-container">
            <div class="contact-info">
              <div class="contact-item">
                <div class="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59531 1.99522 8.06679 2.16708 8.43376 2.48353C8.80073 2.79999 9.03996 3.23945 9.10999 3.72C9.23662 4.68007 9.47144 5.62273 9.80999 6.53C9.94454 6.88792 9.97366 7.27691 9.89391 7.65088C9.81415 8.02485 9.62886 8.36811 9.35999 8.64L8.08999 9.91C9.51355 12.4135 11.5865 14.4864 14.09 15.91L15.36 14.64C15.6319 14.3711 15.9751 14.1858 16.3491 14.1061C16.7231 14.0263 17.1121 14.0555 17.47 14.19C18.3773 14.5286 19.3199 14.7634 20.28 14.89C20.7658 14.9606 21.2094 15.2035 21.5265 15.5735C21.8437 15.9435 22.0122 16.4146 22 16.92Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <div>
                  <h4>Phone</h4>
                  <app-contact-info></app-contact-info>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5Z" stroke="currentColor" stroke-width="2"/>
                    <path d="M3 8L12 13L21 8" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <div>
                  <h4>Email</h4>
                  <app-contact-info></app-contact-info>
                </div>
              </div>
              
              <div class="contact-item">
                <div class="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" stroke-width="2"/>
                    <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                  </svg>
                </div>
                <div>
                  <h4>Location</h4>
                  <app-contact-info></app-contact-info>
                </div>
              </div>
            </div>
            
            <div class="contact-form">
              <h2>Send us a Message</h2>
              <form (ngSubmit)="onSubmit()">
                <div class="form-group">
                  <label class="form-label">Name</label>
                  <input type="text" class="form-control" [(ngModel)]="formData.firstName" name="firstName" placeholder="Your name" required>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-control" [(ngModel)]="formData.email" name="email" placeholder="your&#64;email.com" required>
                </div>
                
                <div class="form-group">
                  <label class="form-label">Message</label>
                  <textarea class="form-control" [(ngModel)]="formData.message" name="message" rows="4" placeholder="Your message" required></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary btn-lg w-100">Send Message</button>
              </form>
            </div>
            
            <div class="contact-info">
              <div class="info-card">
                <h3>Get in Touch</h3>
                <div class="contact-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V19C21 20.1046 20.1046 21 19 21H5C3.89543 21 3 20.1046 3 19V5Z" stroke="currentColor" stroke-width="2"/>
                    <path d="M3 8L12 13L21 8" stroke="currentColor" stroke-width="2"/>
                  </svg>
                  <div>
                    <h4>Email</h4>
                    <p>info&#64;velocitybadminton.com</p>
                    <p>support&#64;velocitybadminton.com</p>
                  </div>
                </div>
                
                <div class="contact-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7293C21.7209 20.9845 21.5573 21.2136 21.3521 21.4019C21.1468 21.5901 20.9046 21.7335 20.6407 21.8227C20.3769 21.9119 20.0974 21.9451 19.82 21.92C16.7428 21.5856 13.787 20.5341 11.19 18.85C8.77382 17.3147 6.72533 15.2662 5.18999 12.85C3.49997 10.2412 2.44824 7.27099 2.11999 4.18C2.095 3.90347 2.12787 3.62476 2.21649 3.36162C2.30512 3.09849 2.44756 2.85669 2.63476 2.65162C2.82196 2.44655 3.0498 2.28271 3.30379 2.17052C3.55777 2.05833 3.83233 2.00026 4.10999 2H7.10999C7.59531 1.99522 8.06679 2.16708 8.43376 2.48353C8.80073 2.79999 9.03996 3.23945 9.10999 3.72C9.23662 4.68007 9.47144 5.62273 9.80999 6.53C9.94454 6.88792 9.97366 7.27691 9.89391 7.65088C9.81415 8.02485 9.62886 8.36811 9.35999 8.64L8.08999 9.91C9.51355 12.4135 11.5865 14.4864 14.09 15.91L15.36 14.64C15.6319 14.3711 15.9751 14.1858 16.3491 14.1061C16.7231 14.0263 17.1121 14.0555 17.47 14.19C18.3773 14.5286 19.3199 14.7634 20.28 14.89C20.7658 14.9606 21.2094 15.2035 21.5265 15.5735C21.8437 15.9435 22.0122 16.4146 22 16.92Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                  <div>
                    <h4>Phone</h4>
                    <p>+1 (555) 123-4567</p>
                    <p>+1 (555) 987-6543</p>
                  </div>
                </div>
                
                <div class="contact-item">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 10C21 17 12 23 12 23S3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.3639 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" stroke-width="2"/>
                    <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" stroke-width="2"/>
                  </svg>
                  <div>
                    <h4>Address</h4>
                    <p>123 Badminton Street</p>
                    <p>Sports City, SC 12345</p>
                    <p>United States</p>
                  </div>
                </div>
              </div>
              
              <div class="info-card">
                <h3>Business Hours</h3>
                <div class="hours-item">
                  <span class="day">Monday - Friday</span>
                  <span class="time">6:00 AM - 10:00 PM</span>
                </div>
                <div class="hours-item">
                  <span class="day">Saturday</span>
                  <span class="time">7:00 AM - 9:00 PM</span>
                </div>
                <div class="hours-item">
                  <span class="day">Sunday</span>
                  <span class="time">8:00 AM - 8:00 PM</span>
                </div>
              </div>
              
              <div class="info-card">
                <h3>Follow Us</h3>
                <div class="social-links">
                  <a href="#" class="social-link">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                    <span>Twitter</span>
                  </a>
                  <a href="#" class="social-link">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23z"/>
                    </svg>
                    <span>Facebook</span>
                  </a>
                  <a href="#" class="social-link">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.059-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                    </svg>
                    <span>Instagram</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Map Section -->
          <div class="col-12 mt-5">
            <div class="info-card">
              <h3>Find Us</h3>
              <app-map></app-map>
            </div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .contact-page {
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
    
    .contact-section {
      padding: 80px 0;
      background: #F5F5F5;
    }
    
    .section-header {
      margin-bottom: 60px;
    }
    
    .section-header h2 {
      font-size: 2.5rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 16px;
    }
    
    .highlight {
      color: var(--primary-color);
    }
    
    .section-header p {
      font-size: 1.125rem;
      color: var(--text-secondary);
    }
    
    .contact-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      max-width: 100%;
      margin: 0 auto;
      width: 100%;
    }
    
    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 30px;
    }
    
    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 20px;
      background: var(--background-color);
      padding: 30px;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }
    
    .contact-icon {
      width: 50px;
      height: 50px;
      background: var(--primary-color);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    
    .contact-icon svg {
      color: var(--text-light);
      width: 24px;
      height: 24px;
    }
    
    .contact-item h4 {
      font-size: 1.25rem;
      margin-bottom: 8px;
      color: var(--text-primary);
      font-weight: 600;
    }
    
    .contact-item p {
      margin: 0;
      color: var(--text-secondary);
      font-size: 1rem;
    }
    
    .contact-form {
      background: var(--background-color);
      padding: 40px;
      border-radius: 16px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    }
    
    .contact-form h2 {
      margin-bottom: 30px;
      color: var(--text-primary);
      font-size: 1.5rem;
      font-weight: 600;
    }
    
    @media (max-width: 768px) {
      .contact-container {
        grid-template-columns: 1fr;
        gap: 40px;
      }
      
      .contact-item {
        padding: 20px;
      }
      
      .contact-form {
        padding: 30px 20px;
      }
    }
    
    .hours-item {
      display: flex;
      justify-content: space-between;
      padding: var(--spacing-sm) 0;
      border-bottom: 1px solid var(--border-color);
    }
    
    .hours-item:last-child {
      border-bottom: none;
    }
    
    .day {
      font-weight: 500;
      color: var(--text-primary);
    }
    
    .time {
      color: var(--text-secondary);
    }
    
    .social-links {
      display: flex;
      flex-direction: column;
      gap: var(--spacing-md);
    }
    
    .social-link {
      display: flex;
      align-items: center;
      gap: var(--spacing-sm);
      color: var(--text-secondary);
      text-decoration: none;
      transition: color var(--transition-fast);
    }
    
    .social-link:hover {
      color: var(--primary-color);
    }
    
    .social-link svg {
      color: var(--primary-color);
    }
    
    @media (max-width: 768px) {
      .page-header h1 {
        font-size: 2.5rem;
      }
      
      .contact-container {
        grid-template-columns: 1fr;
        gap: var(--spacing-lg);
      }
      
      .form-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class ContactComponent implements OnInit {
  formData = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };
  
  constructor(private contentService: ContentService) {}
  
  ngOnInit() {
    // Component initialized - dynamic content will load automatically
  }
  
  onSubmit() {
    if (this.formData.firstName && this.formData.lastName && this.formData.email && this.formData.subject && this.formData.message) {
      alert('Thank you for your message! We will get back to you soon.');
      this.formData = {
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      };
    } else {
      alert('Please fill in all required fields.');
    }
  }
}
