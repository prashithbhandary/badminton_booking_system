import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-upload',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="image-upload-container">
      <div class="preview-area" [class.has-image]="previewUrl">
        <img *ngIf="previewUrl" [src]="previewUrl" [alt]="alt" />
        <div *ngIf="!previewUrl" class="placeholder">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
            <circle cx="8.5" cy="8.5" r="1.5"/>
            <polyline points="21 15 16 10 5 21"/>
          </svg>
          <p>{{ placeholder }}</p>
        </div>
        
        <button 
          *ngIf="previewUrl && !disabled" 
          class="remove-btn" 
          (click)="removeImage()"
          type="button">
          &times;
        </button>
      </div>

      <div class="upload-controls">
        <input 
          #fileInput
          type="file" 
          [accept]="accept"
          (change)="onFileSelected($event)"
          [disabled]="disabled"
          hidden />
        
        <button 
          class="btn btn-upload" 
          (click)="fileInput.click()"
          [disabled]="disabled"
          type="button">
          {{ uploadButtonText }}
        </button>
        
        <p class="upload-hint">{{ hint }}</p>
      </div>

      <div *ngIf="error" class="error-message">
        {{ error }}
      </div>
    </div>
  `,
  styles: [`
    .image-upload-container {
      width: 100%;
    }

    .preview-area {
      width: 100%;
      max-width: 400px;
      height: 250px;
      border: 2px dashed #ccc;
      border-radius: 8px;
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
      overflow: hidden;
      background: #f9f9f9;
      margin-bottom: 15px;
    }

    .preview-area.has-image {
      border-style: solid;
      border-color: #28a745;
    }

    .preview-area img {
      max-width: 100%;
      max-height: 100%;
      object-fit: contain;
    }

    .placeholder {
      text-align: center;
      color: #999;
    }

    .placeholder svg {
      margin-bottom: 10px;
      color: #ccc;
    }

    .placeholder p {
      margin: 0;
      font-size: 14px;
    }

    .remove-btn {
      position: absolute;
      top: 10px;
      right: 10px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(220, 53, 69, 0.9);
      color: white;
      border: none;
      font-size: 24px;
      line-height: 1;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.3s;
    }

    .remove-btn:hover {
      background: rgba(220, 53, 69, 1);
    }

    .upload-controls {
      margin-bottom: 10px;
    }

    .btn-upload {
      padding: 10px 20px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 500;
      transition: background 0.3s;
    }

    .btn-upload:hover:not(:disabled) {
      background: #0056b3;
    }

    .btn-upload:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .upload-hint {
      margin: 10px 0 0;
      font-size: 12px;
      color: #666;
    }

    .error-message {
      color: #dc3545;
      font-size: 14px;
      margin-top: 10px;
    }
  `]
})
export class ImageUploadComponent {
  @Input() previewUrl: string | null = null;
  @Input() accept: string = 'image/*';
  @Input() maxSizeMB: number = 5;
  @Input() placeholder: string = 'No image selected';
  @Input() uploadButtonText: string = 'Choose Image';
  @Input() hint: string = 'Maximum file size: 5MB. Supported formats: JPG, PNG, GIF';
  @Input() alt: string = 'Preview';
  @Input() disabled: boolean = false;

  @Output() fileSelected = new EventEmitter<File>();
  @Output() fileRemoved = new EventEmitter<void>();

  error: string = '';

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      this.error = 'Please select a valid image file';
      return;
    }

    // Validate file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > this.maxSizeMB) {
      this.error = `File size must be less than ${this.maxSizeMB}MB`;
      return;
    }

    this.error = '';
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      this.previewUrl = e.target?.result as string;
    };
    reader.readAsDataURL(file);

    // Emit file
    this.fileSelected.emit(file);

    // Reset input
    input.value = '';
  }

  removeImage(): void {
    this.previewUrl = null;
    this.error = '';
    this.fileRemoved.emit();
  }
}

