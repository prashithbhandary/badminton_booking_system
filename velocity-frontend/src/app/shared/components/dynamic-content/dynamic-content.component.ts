import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService, ContentItem } from '../../../services/content.service';

@Component({
  selector: 'app-dynamic-content',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container *ngIf="!loading && content">{{ content.contentValue }}</ng-container>
    <ng-container *ngIf="!loading && !content && fallbackText">{{ fallbackText }}</ng-container>
    <span *ngIf="loading" class="spinner-border spinner-border-sm" role="status"></span>
  `,
  styles: [`
    :host {
      display: inline;
    }
  `]
})
export class DynamicContentComponent implements OnInit {
  @Input() contentKey!: string;
  @Input() fallbackText: string = '';
  
  content: ContentItem | null = null;
  loading = false;

  constructor(private contentService: ContentService) {}

  ngOnInit() {
    if (this.contentKey) {
      this.loadContent();
    }
  }

  private loadContent() {
    this.loading = true;
    
    this.contentService.getByKey(this.contentKey).subscribe({
      next: (data) => {
        this.content = data;
        this.loading = false;
      },
      error: (err) => {
        // Content not found in database - using fallback text (this is expected)
        if (err.status !== 404) {
          console.error(`Error loading content for key: ${this.contentKey}`, err);
        }
        this.loading = false;
      }
    });
  }
}

