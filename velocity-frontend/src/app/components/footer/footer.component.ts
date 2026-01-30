import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContentService, ContentItem } from '../../services/content.service';
import { ContactInfoComponent } from '../../shared/components/contact-info/contact-info.component';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule, ContactInfoComponent],
  template: `
  <footer class="footer bg-dark text-white py-5">
    <div class="container">
      <div class="row g-4">
        <!-- Brand Section -->
        <div class="col-lg-4 mb-4 mb-lg-0">
          <div class="d-flex align-items-center mb-3">
            <div class="bg-success rounded d-flex align-items-center justify-content-center me-2" style="width: 48px; height: 48px;">
              <span class="text-white fw-bold fs-4">V</span>
            </div>
            <h3 class="mb-0 fw-bold">{{ companyName }}</h3>
          </div>
          <p class="text-white-50 mb-0">{{ companyTagline }}</p>
        </div>

        <!-- Quick Links -->
        <div class="col-6 col-md-3 col-lg-2">
          <h4 class="h6 fw-bold mb-3">Quick Links</h4>
          <ul class="list-unstyled">
            <li class="mb-2"><a routerLink="/" class="text-white-50 text-decoration-none">Home</a></li>
            <li class="mb-2"><a routerLink="/features" class="text-white-50 text-decoration-none">Features</a></li>
            <li class="mb-2"><a routerLink="/coaching" class="text-white-50 text-decoration-none">Coaching</a></li>
            <li class="mb-2"><a routerLink="/membership" class="text-white-50 text-decoration-none">Membership</a></li>
          </ul>
        </div>

        <!-- Support -->
        <div class="col-6 col-md-3 col-lg-2">
          <h4 class="h6 fw-bold mb-3">Support</h4>
          <ul class="list-unstyled">
            <li class="mb-2"><a href="#" class="text-white-50 text-decoration-none">Help Center</a></li>
            <li class="mb-2"><a href="#" class="text-white-50 text-decoration-none">FAQs</a></li>
            <li class="mb-2"><a href="#" class="text-white-50 text-decoration-none">Privacy</a></li>
            <li class="mb-2"><a href="#" class="text-white-50 text-decoration-none">Terms</a></li>
          </ul>
        </div>

        <!-- Contact -->
        <div class="col-12 col-md-6 col-lg-4">
          <h4 class="h6 fw-bold mb-3">Contact</h4>
          <div class="d-flex align-items-start mb-2">
            <svg class="me-2 flex-shrink-0 text-success" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <app-contact-info></app-contact-info>
          </div>
        </div>
      </div>

      <hr class="my-4 border-secondary">

      <div class="row align-items-center">
        <div class="col-md-6 text-center text-md-start mb-3 mb-md-0">
          <p class="text-white-50 mb-0">{{ copyrightText }}</p>
        </div>
        <div class="col-md-6" *ngIf="hasSocialLinks()">
          <div class="d-flex justify-content-center justify-content-md-end gap-3">
            <a *ngIf="facebookUrl" [href]="facebookUrl" target="_blank" rel="noopener noreferrer" class="text-white-50 text-decoration-none">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a *ngIf="twitterUrl" [href]="twitterUrl" target="_blank" rel="noopener noreferrer" class="text-white-50 text-decoration-none">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a *ngIf="youtubeUrl" [href]="youtubeUrl" target="_blank" rel="noopener noreferrer" class="text-white-50 text-decoration-none">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.441 16.892c-2.102.144-6.784.144-8.883 0C5.282 16.736 5.017 15.622 5 12c.017-3.629.285-4.736 2.558-4.892 2.099-.144 6.782-.144 8.883 0C18.718 7.264 18.982 8.378 19 12c-.018 3.629-.285 4.736-2.559 4.892zM10 9.658l4.917 2.338L10 14.342V9.658z"/>
              </svg>
            </a>
            <a *ngIf="instagramUrl" [href]="instagramUrl" target="_blank" rel="noopener noreferrer" class="text-white-50 text-decoration-none">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a *ngIf="whatsappNumber" [href]="getWhatsAppLink()" target="_blank" rel="noopener noreferrer" class="text-white-50 text-decoration-none">
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
`,
styles: [`
  .footer a:hover {
    color: #16a34a !important;
    transition: color 0.2s;
  }
  
  .bg-success {
    background-color: #16a34a !important;
  }
  
  .text-success {
    color: #16a34a !important;
  }
`]
})
export class FooterComponent implements OnInit {
  // Social Media Links
  facebookUrl: string = '';
  instagramUrl: string = '';
  twitterUrl: string = '';
  youtubeUrl: string = '';
  whatsappNumber: string = '';
  whatsappMessage: string = 'Hello! I would like to know more about your badminton courts.';

  // Footer Content
  companyName: string = 'Velocity';
  companyTagline: string = 'Premium badminton courts for players of all levels. Book your court and elevate your game.';
  copyrightText: string = '© 2025 Velocity. All rights reserved.';

  loading = false;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.loadFooterData();
  }

  private loadFooterData() {
    this.loading = true;
    
    // Fetch SOCIAL and FOOTER categories
    const social$ = this.contentService.getByCategory('SOCIAL');
    const footer$ = this.contentService.getByCategory('FOOTER');
    
    // Also fetch from CONTACT category for WHATSAPP_MESSAGE_TEMPLATE
    const contact$ = this.contentService.getByCategory('CONTACT');
    
    forkJoin({
      social: social$,
      footer: footer$,
      contact: contact$
    }).subscribe({
      next: (data) => {
        // Process social media content
        if (data.social) {
          data.social.forEach((item: ContentItem) => {
            switch(item.contentKey) {
              case 'SOCIAL_FACEBOOK_URL':
                this.facebookUrl = item.contentValue || '';
                break;
              case 'SOCIAL_INSTAGRAM_URL':
                this.instagramUrl = item.contentValue || '';
                break;
              case 'SOCIAL_TWITTER_URL':
                this.twitterUrl = item.contentValue || '';
                break;
              case 'SOCIAL_YOUTUBE_URL':
                this.youtubeUrl = item.contentValue || '';
                break;
              case 'SOCIAL_WHATSAPP_NUMBER':
                this.whatsappNumber = item.contentValue || '';
                break;
            }
          });
        }
        
        // Process footer content
        if (data.footer) {
          data.footer.forEach((item: ContentItem) => {
            switch(item.contentKey) {
              case 'FOOTER_COMPANY_NAME':
                this.companyName = item.contentValue || 'Velocity';
                break;
              case 'FOOTER_COMPANY_TAGLINE':
                this.companyTagline = item.contentValue || this.companyTagline;
                break;
              case 'FOOTER_COPYRIGHT_TEXT':
                this.copyrightText = item.contentValue || this.copyrightText;
                break;
            }
          });
        }
        
        // Process contact content for WhatsApp message
        if (data.contact) {
          const whatsappMsg = data.contact.find((item: ContentItem) => item.contentKey === 'WHATSAPP_MESSAGE_TEMPLATE');
          if (whatsappMsg) {
            this.whatsappMessage = whatsappMsg.contentValue || this.whatsappMessage;
          }
        }
        
        this.loading = false;
      },
      error: (err) => {
        // Using default values (this is expected if content not in database)
        this.loading = false;
      }
    });
  }

  getWhatsAppLink(): string {
    if (!this.whatsappNumber) return '#';
    const number = this.whatsappNumber.replace(/[^0-9]/g, '');
    const message = encodeURIComponent(this.whatsappMessage);
    return `https://wa.me/${number}?text=${message}`;
  }

  hasSocialLinks(): boolean {
    return !!(this.facebookUrl || this.instagramUrl || this.twitterUrl || this.youtubeUrl || this.whatsappNumber);
  }
}
