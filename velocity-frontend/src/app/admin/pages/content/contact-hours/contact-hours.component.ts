import { Component, OnInit, OnDestroy, ViewChild, ElementRef, AfterViewInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { AdminContentService } from '../../../services/admin-content.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ContentItem } from '../../../../services/content.service';
import { forkJoin } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';

declare var MapmyIndia: any;

@Component({
  selector: 'app-contact-hours',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './contact-hours.component.html',
  styleUrls: ['./contact-hours.component.scss']
})
export class ContactHoursComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('mapContainer', { static: false }) mapContainer!: ElementRef;
  @ViewChild('searchInput', { static: false }) searchInput!: ElementRef;

  contactForm!: FormGroup;
  isLoading = false;
  isSaving = false;
  error: string | null = null;
  showMapPicker = false;
  mapInitialized = false;
  mapError: string | null = null;
  mapLoading = false;
  searchResults: any[] = [];
  searchQuery = '';
  
  private map: any;
  private marker: any;
  private mapmyindiaLoaded = false;
  private readonly MAPMYINDIA_API_KEY = environment.mapmyindiaApiKey;

  constructor(
    private fb: FormBuilder,
    private contentService: AdminContentService,
    private notificationService: NotificationService,
    private http: HttpClient,
    private changeDetectorRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadContactData();
  }

  ngAfterViewInit(): void {
    // Load MapmyIndia API when view is initialized
    this.loadMapmyIndia();
  }

  ngOnDestroy(): void {
    // Clean up map instance if it exists
    if (this.map) {
      // MapmyIndia doesn't require explicit cleanup, but we'll set to null
      this.map = null;
    }
    if (this.marker) {
      this.marker = null;
    }
  }

  initForm(): void {
    this.contactForm = this.fb.group({
      // Contact Info
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\-\s()]+$/)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required, Validators.maxLength(500)]],
      
      // Map Info
      mapLat: ['', [Validators.pattern(/^-?([0-9]{1,2}|1[0-7][0-9]|180)(\.[0-9]+)?$/)]],
      mapLng: ['', [Validators.pattern(/^-?([0-9]{1,2}|1[0-7][0-9]|180)(\.[0-9]+)?$/)]],
      mapEmbedUrl: ['', [Validators.maxLength(1000)]],
      
      // Operating Hours
      hoursWeekday: ['', [Validators.required, Validators.maxLength(100)]],
      hoursWeekend: ['', [Validators.required, Validators.maxLength(100)]]
    });
  }

  loadContactData(): void {
    this.isLoading = true;
    this.error = null;

    // Fetch all contact-related content by category
    this.contentService.getContentByCategory('CONTACT').subscribe({
      next: (items: ContentItem[]) => {
        // Map content items to form fields
        items.forEach(item => {
          switch(item.contentKey) {
            case 'CONTACT_PHONE':
              this.contactForm.patchValue({ phone: item.contentValue });
              break;
            case 'CONTACT_EMAIL':
              this.contactForm.patchValue({ email: item.contentValue });
              break;
            case 'CONTACT_ADDRESS':
              this.contactForm.patchValue({ address: item.contentValue });
              break;
            case 'CONTACT_MAP_LAT':
              this.contactForm.patchValue({ mapLat: item.contentValue });
              break;
            case 'CONTACT_MAP_LNG':
              this.contactForm.patchValue({ mapLng: item.contentValue });
              break;
            case 'CONTACT_MAP_EMBED_URL':
              this.contactForm.patchValue({ mapEmbedUrl: item.contentValue });
              break;
            case 'OPERATING_HOURS_WEEKDAY':
              this.contactForm.patchValue({ hoursWeekday: item.contentValue });
              break;
            case 'OPERATING_HOURS_WEEKEND':
              this.contactForm.patchValue({ hoursWeekend: item.contentValue });
              break;
          }
        });
        this.isLoading = false;
        
        // If map is already shown and coordinates exist, update the map
        if (this.showMapPicker && this.map && this.contactForm.get('mapLat')?.value && this.contactForm.get('mapLng')?.value) {
          const lat = parseFloat(this.contactForm.get('mapLat')?.value);
          const lng = parseFloat(this.contactForm.get('mapLng')?.value);
          if (lat && lng) {
            this.map.setCenter([lat, lng]);
            this.map.setZoom(15);
            this.addMarker([lat, lng]);
          }
        }
      },
      error: (err) => {
        console.error('Error loading contact data', err);
        this.error = 'Failed to load contact information. Please try again.';
        this.notificationService.showNotification('Failed to load contact data.', 'error');
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
  this.contactForm.markAllAsTouched();
  if (this.contactForm.invalid) {
    this.notificationService.showNotification('Please correct the form errors.', 'error');
    return;
  }

  this.isSaving = true;
  this.error = null;
  const formValues = this.contactForm.value;

  // Prepare content items for bulk update
  const contentItems: any[] = [
    { key: 'CONTACT_PHONE', value: formValues.phone, category: 'CONTACT' },
    { key: 'CONTACT_EMAIL', value: formValues.email, category: 'CONTACT' },
    { key: 'CONTACT_ADDRESS', value: formValues.address, category: 'CONTACT' },
    { key: 'CONTACT_MAP_LAT', value: formValues.mapLat || '', category: 'CONTACT' },
    { key: 'CONTACT_MAP_LNG', value: formValues.mapLng || '', category: 'CONTACT' },
    { key: 'CONTACT_MAP_EMBED_URL', value: formValues.mapEmbedUrl || '', category: 'CONTACT' },
    { key: 'OPERATING_HOURS_WEEKDAY', value: formValues.hoursWeekday, category: 'CONTACT' },
    { key: 'OPERATING_HOURS_WEEKEND', value: formValues.hoursWeekend, category: 'CONTACT' }
  ];

  // Use forkJoin to execute all requests in parallel and wait for all to complete
  const requests = contentItems.map(item => 
    this.contentService.createOrUpdateContent(item)
  );

  forkJoin(requests).subscribe({
    next: () => {
      this.notificationService.showNotification('Contact & Hours updated successfully!', 'success');
      this.isSaving = false;
      this.loadContactData();
    },
    error: (err) => {
      console.error('Error saving content', err);
      this.error = err.error?.message || 'Failed to save contact information.';
      this.notificationService.showNotification(this.error || 'Error saving data', 'error');
      this.isSaving = false;
    }
  });
}

  onReset(): void {
    if (confirm('Are you sure you want to reset the form? All unsaved changes will be lost.')) {
      this.loadContactData();
    }
  }

  getMapIframeUrl(): string {
    const lat = this.contactForm.get('mapLat')?.value;
    const lng = this.contactForm.get('mapLng')?.value;
    
    if (lat && lng) {
      // Generate MapmyIndia embed URL from coordinates
      // Using MapmyIndia's embed service
      return `https://apis.mapmyindia.com/advancedmaps/v1/${this.MAPMYINDIA_API_KEY}/map_load?v=0.1&center=${lat},${lng}&zoom=15`;
    }
    
    return '';
  }

  toggleMapPicker(): void {
    this.showMapPicker = !this.showMapPicker;
    this.mapError = null;
    
    if (!this.showMapPicker) {
      this.mapInitialized = false;
      this.searchResults = [];
      this.searchQuery = '';
      if (this.map) {
        this.map = null;
      }
      if (this.marker) {
        this.marker = null;
      }
    } else if (this.showMapPicker) {
      // Check if API key is configured
      if (!this.MAPMYINDIA_API_KEY || this.MAPMYINDIA_API_KEY === 'YOUR_MAPMYINDIA_API_KEY' || this.MAPMYINDIA_API_KEY === 'YOUR_PRODUCTION_MAPMYINDIA_API_KEY') {
        this.mapError = 'MapmyIndia API key is not configured. Please add your API key in environment.ts\n' +
          'Get your API key from: https://www.mapmyindia.com/api/';
        this.notificationService.showNotification('MapmyIndia API key not configured. Check console for details.', 'error');
        return;
      }
      
      // Force change detection to ensure *ngIf renders the element
      this.changeDetectorRef.detectChanges();
      
      // Wait for Angular to render the DOM elements
      setTimeout(() => {
        // Use direct DOM query instead of ViewChild for more reliability
        const container = document.getElementById('mapContainer');
        
        if (!container) {
          console.error('❌ Map container element with id "mapContainer" not found in DOM');
          this.mapError = 'Map container not found. Check HTML template has id="mapContainer".';
          this.notificationService.showNotification('Map container not found. Please try again.', 'error');
          return;
        }

        // Check if MapmyIndia is loaded
        if (this.mapmyindiaLoaded && typeof MapmyIndia !== 'undefined') {
          this.initMap();
        } else if (!this.mapmyindiaLoaded) {
          // Wait for MapmyIndia to load
          this.mapLoading = true;
          const checkLoaded = setInterval(() => {
            if (this.mapmyindiaLoaded && typeof MapmyIndia !== 'undefined') {
              clearInterval(checkLoaded);
              this.mapLoading = false;
              
              // Verify container still exists before initializing
              const container = document.getElementById('mapContainer');
              if (container) {
                this.initMap();
              } else {
                this.mapError = 'Map container not found after MapmyIndia loaded.';
                this.notificationService.showNotification('Map container issue. Please try again.', 'error');
              }
            }
          }, 100);
          
          // Timeout after 15 seconds
          setTimeout(() => {
            clearInterval(checkLoaded);
            this.mapLoading = false;
            if (!this.mapmyindiaLoaded) {
              this.mapError = 'MapmyIndia failed to load. Check: 1) API key is valid, 2) Internet connection, 3) API key is registered at https://developer.mappls.com/';
              this.notificationService.showNotification('Failed to load MapmyIndia. Check console for troubleshooting steps.', 'error');
            }
          }, 15000);
        }
      }, 500); // Increased delay to ensure DOM rendering
    }
  }

  private loadMapmyIndia(): void {
    // Check if API key is configured
    if (!this.MAPMYINDIA_API_KEY || this.MAPMYINDIA_API_KEY === 'YOUR_MAPMYINDIA_API_KEY' || this.MAPMYINDIA_API_KEY === 'YOUR_PRODUCTION_MAPMYINDIA_API_KEY') {
      console.warn('⚠️ MapmyIndia API key is not configured. Please add your API key in environment.ts');
      console.warn('Get your API key from: https://www.mapmyindia.com/api/');
      return;
    }

    // Check if MapmyIndia is already loaded
    if (typeof MapmyIndia !== 'undefined') {
      this.mapmyindiaLoaded = true;
      return;
    }

    // Check if script is already in the DOM
    if (document.querySelector('script[src*="mapmyindia.com"]')) {
      // Wait for script to load
      const checkMapmyIndia = setInterval(() => {
        if (typeof MapmyIndia !== 'undefined') {
          this.mapmyindiaLoaded = true;
          clearInterval(checkMapmyIndia);
          
          if (this.showMapPicker) {
            setTimeout(() => {
              this.initMap();
            }, 200);
          }
        }
      }, 100);
      return;
    }

    // Load MapmyIndia JavaScript API
    const script = document.createElement('script');
    script.src = `https://apis.mapmyindia.com/advancedmaps/v1/${this.MAPMYINDIA_API_KEY}/map_load?v=0.1`;
    script.async = true;
    script.defer = true;
    
    script.onload = () => {
      // Check if MapmyIndia loaded successfully
      if (typeof MapmyIndia !== 'undefined') {
        this.mapmyindiaLoaded = true;
        
        if (this.showMapPicker) {
          setTimeout(() => {
            this.initMap();
          }, 200);
        }
      } else {
        this.mapError = 'MapmyIndia API loaded but MapmyIndia object is undefined. Check browser console for details.';
        this.notificationService.showNotification('MapmyIndia API failed to initialize.', 'error');
      }
    };
    
    script.onerror = (error) => {
      console.error('❌ Failed to load MapmyIndia API:', error);
      this.mapError = 'Failed to load MapmyIndia API. Common issues:\n' +
        '1. API key is invalid or missing\n' +
        '2. API key is not activated in MapmyIndia Developer Portal\n' +
        '3. Internet connection issue\n\n' +
        'Please check: https://developer.mappls.com/';
      this.notificationService.showNotification('Failed to load MapmyIndia API. Check console for details.', 'error');
    };
    
    document.head.appendChild(script);
  }

  private initMap(): void {
    // Use direct DOM query instead of ViewChild for more reliability
    const container = document.getElementById('mapContainer');
    
    if (!container) {
      console.error('❌ Map container not found');
      this.mapError = 'Map container not found';
      this.notificationService.showNotification('Map container not found. Please try again.', 'error');
      return;
    }

    if (!this.mapmyindiaLoaded || typeof MapmyIndia === 'undefined') {
      console.error('MapmyIndia not loaded');
      this.mapError = 'MapmyIndia API not loaded';
      this.notificationService.showNotification('MapmyIndia API not loaded. Please refresh the page.', 'error');
      return;
    }

    try {
      const lat = parseFloat(this.contactForm.get('mapLat')?.value) || 12.9716; // Default: Bangalore
      const lng = parseFloat(this.contactForm.get('mapLng')?.value) || 77.5946;

      // Ensure container is not null before passing to MapmyIndia
      if (!container) {
        throw new Error('Container is null');
      }

      // Initialize MapmyIndia map
      this.map = new MapmyIndia.Map(container, {
        center: [lat, lng], // [latitude, longitude] format for MapmyIndia
        zoom: 15,
        zoomControl: true,
        hybrid: false,
        traffic: false
      });

      this.mapInitialized = true;
      this.mapError = null;

      // Add marker if coordinates exist
      if (lat && lng && (this.contactForm.get('mapLat')?.value || this.contactForm.get('mapLng')?.value)) {
        this.addMarker([lat, lng]);
      }

      // Add click listener on map
      this.map.on('click', (event: any) => {
        const clickedLat = event.latlng.lat;
        const clickedLng = event.latlng.lng;

        // Update form fields
        this.contactForm.patchValue({
          mapLat: clickedLat.toFixed(6),
          mapLng: clickedLng.toFixed(6)
        });

        // Add marker at clicked location
        this.addMarker([clickedLat, clickedLng]);
        this.notificationService.showNotification(
          `Location selected: ${clickedLat.toFixed(6)}, ${clickedLng.toFixed(6)}`, 
          'success'
        );
      });
    } catch (error) {
      console.error('Error initializing map:', error);
      this.mapError = 'Error initializing map: ' + (error as Error).message;
      this.notificationService.showNotification('Error initializing map. Check console for details.', 'error');
    }
  }

  searchLocation(query: string): void {
    if (!query || query.length < 2) {
      this.searchResults = [];
      return;
    }

    this.searchQuery = query;
    
    // Use backend proxy endpoint to avoid CORS issues
    // Only pass the query parameter - backend will use default refLocation if needed
    const apiUrl = environment.apiUrl;
    const url = `${apiUrl}/map/search?query=${encodeURIComponent(query)}`;
    
    this.http.get<any>(url).subscribe({
      next: (response) => {
        console.log('Search results:', response);
        
        // Check MapmyIndia API response structure
        // Response might be directly the JSON object or wrapped
        let suggestedLocations: any[] = [];
        
        if (response.responseCode === 200 && response.suggestedLocations) {
          suggestedLocations = response.suggestedLocations;
        } else if (Array.isArray(response)) {
          suggestedLocations = response;
        } else if (response.suggestedLocations) {
          suggestedLocations = response.suggestedLocations;
        }
        
        if (suggestedLocations && suggestedLocations.length > 0) {
          // Map the results to our expected format
          this.searchResults = suggestedLocations.map((location: any) => ({
            placeName: location.placeName || location.name || location.location || '',
            address: location.placeAddress || location.address || location.placeAddr || '',
            latitude: location.latitude || location.lat,
            longitude: location.longitude || location.lng || location.lon,
            distance: location.distance
          }));
        } else {
          this.searchResults = [];
          if (query.length >= 3) {
            this.notificationService.showNotification('No locations found. Try a different search term.', 'info');
          }
        }
      },
      error: (err) => {
        console.error('Error searching location:', {
          status: err.status,
          statusText: err.statusText,
          message: err.message,
          url: err.url,
          error: err.error,
          originalError: err.originalError
        });
        this.searchResults = [];
        
        // Only show notification if it's not a handled error (like 404)
        if (err.status !== 404 && err.status !== 412) {
          this.notificationService.showNotification('Error searching location. Please try again.', 'error');
        }
      }
    });
  }

  selectSearchResult(result: any): void {
    const lat = parseFloat(result.latitude);
    const lng = parseFloat(result.longitude);

    if (isNaN(lat) || isNaN(lng)) {
      this.notificationService.showNotification('Invalid location coordinates.', 'error');
      return;
    }

    // Update form fields
    this.contactForm.patchValue({
      mapLat: lat.toFixed(6),
      mapLng: lng.toFixed(6)
    });

    // Center map and add marker
    if (this.map) {
      this.map.setCenter([lat, lng]);
      this.map.setZoom(15);
      this.addMarker([lat, lng]);
    }

    this.searchResults = [];
    this.searchQuery = '';
    
    // Clear search input
    if (this.searchInput && this.searchInput.nativeElement) {
      this.searchInput.nativeElement.value = '';
    }

    this.notificationService.showNotification('Location selected: ' + (result.placeName || result.address || 'Selected location'), 'success');
  }

  private addMarker(position: [number, number]): void {
    try {
      // Remove existing marker
      if (this.marker) {
        if (this.map.removeLayer) {
          this.map.removeLayer(this.marker);
        } else if (this.marker.remove) {
          this.marker.remove();
        }
      }

      // Add new marker (MapmyIndia uses [lat, lng] format)
      // MapmyIndia marker syntax may vary - trying common patterns
      if (MapmyIndia.Marker) {
        this.marker = new MapmyIndia.Marker({
          position: position,
          draggable: true,
          map: this.map
        });

        // Update coordinates when marker is dragged
        this.marker.on('dragend', (event: any) => {
          const draggedLat = event.target.getLatLng().lat;
          const draggedLng = event.target.getLatLng().lng;

          this.contactForm.patchValue({
            mapLat: draggedLat.toFixed(6),
            mapLng: draggedLng.toFixed(6)
          });

          this.notificationService.showNotification('Location updated!', 'success');
        });
      } else {
        // Fallback: use map's addMarker method if available
        if (this.map.addMarker) {
          this.marker = this.map.addMarker(position);
        } else {
          console.warn('MapmyIndia.Marker not available. Marker functionality may be limited.');
        }
      }
    } catch (error) {
      console.error('Error adding marker:', error);
      this.notificationService.showNotification('Could not add marker. You can still click on the map to select location.', 'warning');
    }
  }

  useCurrentLocation(): void {
    if (!navigator.geolocation) {
      this.notificationService.showNotification('Geolocation is not supported by your browser', 'error');
      return;
    }

    this.notificationService.showNotification('Getting your current location...', 'info');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        this.contactForm.patchValue({
          mapLat: lat.toFixed(6),
          mapLng: lng.toFixed(6)
        });

        if (this.map) {
          this.map.setCenter([lat, lng]);
          this.map.setZoom(15);
          this.addMarker([lat, lng]);
        }

        this.notificationService.showNotification('Current location set!', 'success');
      },
      (error) => {
        this.notificationService.showNotification('Error getting location: ' + error.message, 'error');
      }
    );
  }
}

