import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService, ContentItem } from '../../../services/content.service';

interface Testimonial {
  text: string;
  author: string;
  role: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container *ngIf="!loading && testimonials.length > 0">
      <div class="row g-4">
        <div *ngFor="let testimonial of testimonials" class="col-md-6 col-lg-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body p-4">
              <div class="text-warning mb-3">
                <span class="fs-5">★★★★★</span>
              </div>
              <p class="mb-4">"{{ testimonial.text }}"</p>
              <div class="d-flex align-items-center">
                <div class="bg-success rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 48px; height: 48px;">
                  <span class="text-white fw-bold">{{ getInitials(testimonial.author) }}</span>
                </div>
                <div>
                  <h6 class="mb-0 fw-bold">{{ testimonial.author }}</h6>
                  <small class="text-muted">{{ testimonial.role }}</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ng-container>
    
    <!-- Fallback: Show default testimonials if none found -->
    <ng-container *ngIf="!loading && testimonials.length === 0">
      <div class="row g-4">
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body p-4">
              <div class="text-warning mb-3">
                <span class="fs-5">★★★★★</span>
              </div>
              <p class="mb-4">"Velocity has completely transformed my badminton experience. The booking process is so smooth and the courts are always in perfect condition."</p>
              <div class="d-flex align-items-center">
                <div class="bg-success rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 48px; height: 48px;">
                  <span class="text-white fw-bold">RK</span>
                </div>
                <div>
                  <h6 class="mb-0 fw-bold">Rajesh Kumar</h6>
                  <small class="text-muted">Premium Member</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body p-4">
              <div class="text-warning mb-3">
                <span class="fs-5">★★★★★</span>
              </div>
              <p class="mb-4">"The coaching programs are exceptional. My game has improved dramatically since joining the intermediate program."</p>
              <div class="d-flex align-items-center">
                <div class="bg-success rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 48px; height: 48px;">
                  <span class="text-white fw-bold">PS</span>
                </div>
                <div>
                  <h6 class="mb-0 fw-bold">Priya Sharma</h6>
                  <small class="text-muted">Elite Member</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="col-md-6 col-lg-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-body p-4">
              <div class="text-warning mb-3">
                <span class="fs-5">★★★★★</span>
              </div>
              <p class="mb-4">"The membership benefits are incredible. Priority booking and discounts make it so convenient to play regularly."</p>
              <div class="d-flex align-items-center">
                <div class="bg-success rounded-circle d-flex align-items-center justify-content-center me-3" style="width: 48px; height: 48px;">
                  <span class="text-white fw-bold">AM</span>
                </div>
                <div>
                  <h6 class="mb-0 fw-bold">Anil Mehta</h6>
                  <small class="text-muted">Basic Member</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ng-container>
    
    <div *ngIf="loading" class="text-center py-5">
      <div class="spinner-border text-success" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class TestimonialsComponent implements OnInit {
  testimonials: Testimonial[] = [];
  loading = false;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.loadTestimonials();
  }

  private loadTestimonials() {
    this.loading = true;
    
    this.contentService.getByCategory('TESTIMONIAL').subscribe({
      next: (data: ContentItem[]) => {
        // Parse testimonials from content items
        const testimonialMap: { [key: number]: Testimonial } = {};
        
        data.forEach(item => {
          const match = item.contentKey.match(/TESTIMONIAL_(\d+)_(TEXT|AUTHOR|ROLE)/);
          if (match) {
            const index = parseInt(match[1]);
            const field = match[2].toLowerCase() as keyof Testimonial;
            
            if (!testimonialMap[index]) {
              testimonialMap[index] = { text: '', author: '', role: '' };
            }
            
            testimonialMap[index][field] = item.contentValue;
          }
        });
        
        // Convert map to array and sort by index
        this.testimonials = Object.values(testimonialMap)
          .filter(t => t.text && t.author && t.role) // Only include complete testimonials
          .slice(0, 3); // Show max 3 testimonials
        
        this.loading = false;
      },
      error: (err) => {
        // Using default testimonials (this is expected if content not in database)
        this.loading = false;
      }
    });
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  }
}

