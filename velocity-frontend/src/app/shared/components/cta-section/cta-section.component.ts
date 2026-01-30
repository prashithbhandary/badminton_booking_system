import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContentService, ContentItem } from '../../../services/content.service';

@Component({
  selector: 'app-cta-section',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <ng-container *ngIf="!loading && (ctaTitle || ctaSubtitle || ctaButton)">
      <section class="cta-section py-5 bg-success text-white">
        <div class="container py-5">
          <div class="row justify-content-center text-center">
            <div class="col-lg-8">
              <h2 *ngIf="ctaTitle" class="display-5 fw-bold mb-3">{{ ctaTitle }}</h2>
              <p *ngIf="ctaSubtitle" class="lead mb-4 opacity-90">{{ ctaSubtitle }}</p>
              <a *ngIf="ctaButton" routerLink="/booking" class="btn btn-warning btn-lg px-5 shadow-lg">
                {{ ctaButton }}
              </a>
            </div>
          </div>
        </div>
      </section>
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
    
    .cta-section {
      background: linear-gradient(135deg, #16a34a 0%, #15803d 100%);
    }
  `]
})
export class CTASectionComponent implements OnInit {
  ctaTitle: string = '';
  ctaSubtitle: string = '';
  ctaButton: string = '';
  loading = false;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.loadCTAContent();
  }

  private loadCTAContent() {
    this.loading = true;
    
    this.contentService.getByCategory('CTA').subscribe({
      next: (data: ContentItem[]) => {
        data.forEach(item => {
          switch(item.contentKey) {
            case 'FINAL_CTA_TITLE':
              this.ctaTitle = item.contentValue || '';
              break;
            case 'FINAL_CTA_SUBTITLE':
              this.ctaSubtitle = item.contentValue || '';
              break;
            case 'FINAL_CTA_BUTTON':
              this.ctaButton = item.contentValue || '';
              break;
          }
        });
        this.loading = false;
      },
      error: (err) => {
        // Using default values (this is expected if content not in database)
        this.loading = false;
      }
    });
  }
}

