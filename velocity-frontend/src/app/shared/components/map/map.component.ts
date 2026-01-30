import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentService, ContentItem } from '../../../services/content.service';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-map',
  standalone: true,
  imports: [CommonModule],
  template: `
    <ng-container *ngIf="!loading">
      <!-- Use embed URL if available -->
      <div *ngIf="mapEmbedUrl" class="map-container">
        <div class="ratio ratio-16x9">
          <iframe
            [src]="safeEmbedUrl"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>
      
      <!-- Use coordinates if embed URL not available -->
      <div *ngIf="!mapEmbedUrl && mapLat && mapLng" class="map-container">
        <div class="ratio ratio-16x9">
          <iframe
            [src]="safeMapUrl"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade">
          </iframe>
        </div>
      </div>
      
      <!-- Fallback message if no map data -->
      <div *ngIf="!mapEmbedUrl && (!mapLat || !mapLng)" class="map-placeholder text-center p-5 bg-light rounded">
        <i class="bi bi-geo-alt-fill text-muted" style="font-size: 3rem;"></i>
        <p class="text-muted mt-3">Map location coming soon</p>
      </div>
    </ng-container>
    
    <div *ngIf="loading" class="text-center p-5">
      <div class="spinner-border text-success" role="status">
        <span class="visually-hidden">Loading map...</span>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
    
    .map-container {
      width: 100%;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    .map-placeholder {
      min-height: 400px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
  `]
})
export class MapComponent implements OnInit {
  mapLat: string = '';
  mapLng: string = '';
  mapEmbedUrl: string = '';
  loading = false;
  safeEmbedUrl: SafeResourceUrl | null = null;
  safeMapUrl: SafeResourceUrl | null = null;

  constructor(
    private contentService: ContentService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    this.loadMapData();
  }

  private loadMapData() {
    this.loading = true;
    
    this.contentService.getByCategory('CONTACT').subscribe({
      next: (data: ContentItem[]) => {
        data.forEach(item => {
          switch(item.contentKey) {
            case 'CONTACT_MAP_LAT':
              this.mapLat = item.contentValue || '';
              break;
            case 'CONTACT_MAP_LNG':
              this.mapLng = item.contentValue || '';
              break;
            case 'CONTACT_MAP_EMBED_URL':
              this.mapEmbedUrl = item.contentValue || '';
              break;
          }
        });
        
        // Sanitize URLs for safe embedding
        if (this.mapEmbedUrl) {
          this.safeEmbedUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.mapEmbedUrl);
        } else if (this.mapLat && this.mapLng) {
          // Generate MapmyIndia embed URL from coordinates
          // Using MapmyIndia's embed service (iframe approach)
          // Alternative: Use OpenStreetMap embed if MapmyIndia embed not available
          const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${parseFloat(this.mapLng) - 0.01},${parseFloat(this.mapLat) - 0.01},${parseFloat(this.mapLng) + 0.01},${parseFloat(this.mapLat) + 0.01}&layer=mapnik&marker=${this.mapLat},${this.mapLng}`;
          this.safeMapUrl = this.sanitizer.bypassSecurityTrustResourceUrl(mapUrl);
        }
        
        this.loading = false;
      },
      error: (err) => {
        // Using default values (this is expected if content not in database)
        this.loading = false;
      }
    });
  }
}

