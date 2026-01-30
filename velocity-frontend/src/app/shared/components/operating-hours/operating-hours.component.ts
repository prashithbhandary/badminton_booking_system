import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService, ContentItem } from '../../../services/content.service';

@Component({
  selector: 'app-operating-hours',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container *ngIf="!loading && hours">
      <p class="mb-0">{{ days }}<br><span class="text-success fw-bold">{{ hours }}</span></p>
    </ng-container>
    <ng-container *ngIf="!loading && !hours">
      <p class="mb-0">Monday - Sunday<br><span class="text-success fw-bold">6:00 AM - 10:00 PM</span></p>
    </ng-container>
    <div *ngIf="loading" class="spinner-border spinner-border-sm text-success" role="status"></div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class OperatingHoursComponent implements OnInit {
  days: string = 'Monday - Sunday';
  hours: string = '6:00 AM - 10:00 PM';
  loading = false;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    this.loadOperatingHours();
  }

  private loadOperatingHours() {
    this.loading = true;
    
    // Fetch from CONTACT category (where admin saves it)
    this.contentService.getByCategory('CONTACT').subscribe({
      next: (data: ContentItem[]) => {
        if (data.length > 0) {
          // Look for the keys that admin saves: OPERATING_HOURS_WEEKDAY and OPERATING_HOURS_WEEKEND
          const weekdayItem = data.find(item => item.contentKey === 'OPERATING_HOURS_WEEKDAY');
          const weekendItem = data.find(item => item.contentKey === 'OPERATING_HOURS_WEEKEND');
          
          // Combine weekday and weekend if both exist, or use weekday as default
          if (weekdayItem && weekendItem) {
            this.days = 'Monday - Sunday';
            this.hours = `${weekdayItem.contentValue} / ${weekendItem.contentValue}`;
          } else if (weekdayItem) {
            this.days = 'Monday - Sunday';
            this.hours = weekdayItem.contentValue;
          } else if (weekendItem) {
            this.days = 'Monday - Sunday';
            this.hours = weekendItem.contentValue;
          }
        }
        this.loading = false;
      },
      error: (err) => {
        // Using default operating hours (this is expected if content not in database)
        this.loading = false;
      }
    });
  }
}

