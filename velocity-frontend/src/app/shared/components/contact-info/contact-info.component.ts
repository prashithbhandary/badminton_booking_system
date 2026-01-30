import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService, ContentItem } from '../../../services/content.service';

@Component({
  selector: 'app-contact-info',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container *ngIf="!loading">
      <p *ngIf="phone" class="mb-1">📞 <a [href]="'tel:' + phone" class="text-decoration-none text-dark">{{ phone }}</a></p>
      <p *ngIf="email" class="mb-0">✉️ <a [href]="'mailto:' + email" class="text-decoration-none text-dark">{{ email }}</a></p>
      <p *ngIf="address" class="mb-0">{{ address }}</p>
    </ng-container>
    <div *ngIf="loading" class="spinner-border spinner-border-sm text-success" role="status"></div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class ContactInfoComponent implements OnInit {
  phone: string = '+91 98765 43210';
  email: string = 'info@velocity.com';
  address: string = '123 Badminton Street, Bangalore, Karnataka 560001';
  loading = false;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.loadContactInfo();
  }

  private loadContactInfo() {
    this.loading = true;
    
    this.contentService.getContactInfo().subscribe({
      next: (data: ContentItem[]) => {
        data.forEach(item => {
          const key = item.contentKey.toLowerCase();
          if (key.includes('phone')) {
            this.phone = item.contentValue;
          } else if (key.includes('email')) {
            this.email = item.contentValue;
          } else if (key.includes('address')) {
            this.address = item.contentValue;
          }
        });
        this.loading = false;
      },
      error: (err) => {
        // Using default contact info (this is expected if content not in database)
        this.loading = false;
      }
    });
  }
}

