import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AdminGalleryService } from '../../../services/admin-gallery.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { GalleryImage } from '../../../../services/gallery.service';
import { ImageUploadComponent } from '../../../../shared/components/image-upload/image-upload.component';

interface CreateImageRequest {
  imageUrl: string;
  imageType: string;
  altText?: string;
  displayOrder: number;
  isActive: boolean;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ImageUploadComponent],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent implements OnInit {
  images: GalleryImage[] = [];
  filteredImages: GalleryImage[] = [];
  imageForm!: FormGroup;
  isLoading = false;
  isSaving = false;
  isUploading = false;
  error: string | null = null;
  
  selectedImageType: string = 'ALL';
  isAddMode = false;
  editingImageId: number | null = null;
  selectedFile: File | null = null;
  previewUrl: string | null = null;

  imageTypes = [
    { value: 'HERO', label: 'Hero Banner', icon: 'bi-image', color: '#667eea' },
    { value: 'GALLERY', label: 'Gallery', icon: 'bi-images', color: '#f093fb' },
    { value: 'FACILITY', label: 'Facilities', icon: 'bi-building', color: '#4facfe' },
    { value: 'ABOUT', label: 'About Us', icon: 'bi-info-circle', color: '#43e97b' },
    { value: 'TESTIMONIAL', label: 'Testimonials', icon: 'bi-chat-quote', color: '#fa709a' },
    { value: 'LOGO', label: 'Logo/Branding', icon: 'bi-badge-tm', color: '#30cfd0' },
    { value: 'BANNER', label: 'Promotional', icon: 'bi-megaphone', color: '#a8edea' }
  ];

  constructor(
    private fb: FormBuilder,
    private galleryService: AdminGalleryService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadImages();
  }

  initForm(): void {
    this.imageForm = this.fb.group({
      imageType: ['GALLERY', Validators.required],
      altText: ['', [Validators.required, Validators.maxLength(200)]],
      displayOrder: [1, [Validators.required, Validators.min(1)]],
      isActive: [true]
    });
  }

  loadImages(): void {
    this.isLoading = true;
    this.error = null;

    this.galleryService.getAllImages().subscribe({
      next: (images: GalleryImage[]) => {
        this.images = images.sort((a, b) => a.displayOrder - b.displayOrder);
        this.filterImages();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading images', err);
        this.error = 'Failed to load gallery images. Please try again.';
        this.notificationService.showNotification('Failed to load images.', 'error');
        this.isLoading = false;
      }
    });
  }

  filterImages(): void {
    if (this.selectedImageType === 'ALL') {
      this.filteredImages = [...this.images];
    } else {
      this.filteredImages = this.images.filter(img => img.imageType === this.selectedImageType);
    }
  }

  onFilterChange(type: string): void {
    this.selectedImageType = type;
    this.filterImages();
  }

  onFileSelected(file: File): void {
    this.selectedFile = file;
  }

  onFileRemoved(): void {
    this.selectedFile = null;
    this.previewUrl = null;
  }

  onAddNew(): void {
    this.isAddMode = true;
    this.editingImageId = null;
    this.selectedFile = null;
    this.previewUrl = null;
    this.imageForm.reset({
      imageType: this.selectedImageType !== 'ALL' ? this.selectedImageType : 'GALLERY',
      displayOrder: this.getNextDisplayOrder(),
      isActive: true
    });
  }

  onEdit(image: GalleryImage): void {
    this.isAddMode = true;
    this.editingImageId = image.imageId;
    this.selectedFile = null;
    this.previewUrl = image.imageUrl; // Show existing image
    this.imageForm.patchValue({
      imageType: image.imageType,
      altText: image.altText,
      displayOrder: image.displayOrder,
      isActive: image.isActive
    });
  }

  onCancel(): void {
    this.isAddMode = false;
    this.editingImageId = null;
    this.selectedFile = null;
    this.previewUrl = null;
    this.imageForm.reset();
  }

  onSubmit(): void {
    this.imageForm.markAllAsTouched();
    if (this.imageForm.invalid) {
      this.notificationService.showNotification('Please correct the form errors.', 'error');
      return;
    }

    // For new images, file is required
    if (!this.editingImageId && !this.selectedFile) {
      this.notificationService.showNotification('Please select an image file.', 'error');
      return;
    }

    this.isSaving = true;
    this.isUploading = true;
    this.error = null;

    if (this.editingImageId) {
      // Update existing image metadata (without file if not changed)
      if (this.selectedFile) {
        // Upload new file for existing image
        const uploadFormData = new FormData();
        uploadFormData.append('file', this.selectedFile);
        uploadFormData.append('imageType', this.imageForm.value.imageType);
        uploadFormData.append('altText', this.imageForm.value.altText || '');
        uploadFormData.append('displayOrder', this.imageForm.value.displayOrder.toString());
        uploadFormData.append('isActive', this.imageForm.value.isActive.toString());

        this.galleryService.uploadImage(uploadFormData).subscribe({
          next: (newImage) => {
            // Delete old image and use new one
            this.galleryService.deleteImage(this.editingImageId!).subscribe({
              next: () => {
                this.notificationService.showNotification('Image updated successfully!', 'success');
                this.isSaving = false;
                this.isUploading = false;
                this.isAddMode = false;
                this.editingImageId = null;
                this.selectedFile = null;
                this.previewUrl = null;
                this.loadImages();
              },
              error: (err) => {
                console.error('Error deleting old image', err);
                this.notificationService.showNotification('Image updated but old file remains.', 'warning');
                this.isSaving = false;
                this.isUploading = false;
                this.isAddMode = false;
                this.editingImageId = null;
                this.loadImages();
              }
            });
          },
          error: (err) => {
            console.error('Error uploading new image', err);
            this.error = err.error?.message || 'Failed to upload image.';
            this.notificationService.showNotification(this.error || 'Error uploading image', 'error');
            this.isSaving = false;
            this.isUploading = false;
          }
        });
      } else {
        // Update only metadata
        const updateData = {
          altText: this.imageForm.value.altText,
          displayOrder: this.imageForm.value.displayOrder,
          isActive: this.imageForm.value.isActive
        };

        this.galleryService.updateImage(this.editingImageId, updateData).subscribe({
          next: () => {
            this.notificationService.showNotification('Image metadata updated successfully!', 'success');
            this.isSaving = false;
            this.isUploading = false;
            this.isAddMode = false;
            this.editingImageId = null;
            this.previewUrl = null;
            this.loadImages();
          },
          error: (err) => {
            console.error('Error updating image metadata', err);
            this.error = err.error?.message || 'Failed to update image.';
            this.notificationService.showNotification(this.error || 'Error updating image', 'error');
            this.isSaving = false;
            this.isUploading = false;
          }
        });
      }
    } else {
      // Upload new image
      const formData = new FormData();
      formData.append('file', this.selectedFile!);
      formData.append('imageType', this.imageForm.value.imageType);
      formData.append('altText', this.imageForm.value.altText || '');
      formData.append('displayOrder', this.imageForm.value.displayOrder.toString());
      formData.append('isActive', this.imageForm.value.isActive.toString());

      this.galleryService.uploadImage(formData).subscribe({
        next: () => {
          this.notificationService.showNotification('Image uploaded successfully!', 'success');
          this.isSaving = false;
          this.isUploading = false;
          this.isAddMode = false;
          this.selectedFile = null;
          this.previewUrl = null;
          this.imageForm.reset();
          this.loadImages();
        },
        error: (err) => {
          console.error('Error uploading image', err);
          this.error = err.error?.message || 'Failed to upload image.';
          this.notificationService.showNotification(this.error || 'Error uploading image', 'error');
          this.isSaving = false;
          this.isUploading = false;
        }
      });
    }
  }

  onToggleStatus(imageId: number): void {
    this.galleryService.toggleImageStatus(imageId).subscribe({
      next: () => {
        this.notificationService.showNotification('Image status updated!', 'success');
        this.loadImages();
      },
      error: (err) => {
        console.error('Error toggling image status', err);
        this.notificationService.showNotification('Failed to update image status.', 'error');
      }
    });
  }

  onDelete(imageId: number): void {
    if (!confirm('Are you sure you want to delete this image? This action cannot be undone.')) {
      return;
    }

    this.galleryService.deleteImage(imageId).subscribe({
      next: () => {
        this.notificationService.showNotification('Image deleted successfully!', 'success');
        this.loadImages();
      },
      error: (err) => {
        console.error('Error deleting image', err);
        this.notificationService.showNotification('Failed to delete image.', 'error');
      }
    });
  }

  getNextDisplayOrder(): number {
    if (this.filteredImages.length === 0) return 1;
    const maxOrder = Math.max(...this.filteredImages.map(img => img.displayOrder));
    return maxOrder + 1;
  }

  getTypeInfo(type: string) {
    return this.imageTypes.find(t => t.value === type) || this.imageTypes[0];
  }

  getImageCount(type: string): number {
    return this.images.filter(img => img.imageType === type).length;
  }

  onImageError(event: Event): void {
  const target = event.target as HTMLImageElement;
  if (target && !target.dataset['errorHandled']) {
    target.dataset['errorHandled'] = 'true'; // Prevent infinite loop
    // Use inline SVG placeholder
    target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23ddd" width="400" height="300"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EImage Not Found%3C/text%3E%3C/svg%3E';
    target.alt = 'Image not found';
  }
}
}
