import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { AdminContentService } from '../../../services/admin-content.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ContentItem } from '../../../../services/content.service';

interface Testimonial {
  text: string;
  author: string;
  role: string;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.scss']
})
export class TestimonialsComponent implements OnInit {
  testimonialsForm!: FormGroup;
  isLoading = false;
  isSaving = false;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private contentService: AdminContentService,
    private notificationService: NotificationService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadTestimonials();
  }

  initForm(): void {
    this.testimonialsForm = this.fb.group({
      testimonials: this.fb.array([
        this.createTestimonialGroup(1),
        this.createTestimonialGroup(2),
        this.createTestimonialGroup(3)
      ])
    });
  }

  createTestimonialGroup(index: number): FormGroup {
    return this.fb.group({
      text: ['', [Validators.required, Validators.maxLength(500)]],
      author: ['', [Validators.required, Validators.maxLength(100)]],
      role: ['', [Validators.required, Validators.maxLength(100)]],
      index: [index]
    });
  }

  get testimonials(): FormArray {
    return this.testimonialsForm.get('testimonials') as FormArray;
  }

  loadTestimonials(): void {
    this.isLoading = true;
    this.error = null;

    // Fetch all testimonial content by category
    this.contentService.getContentByCategory('TESTIMONIAL').subscribe({
      next: (items: ContentItem[]) => {
        // Map content items to form
        const testimonialData: any = {};
        
        items.forEach(item => {
          const match = item.contentKey.match(/TESTIMONIAL_(\d+)_(TEXT|AUTHOR|ROLE)/);
          if (match) {
            const index = parseInt(match[1]) - 1; // 0-based index
            const field = match[2].toLowerCase();
            
            if (!testimonialData[index]) {
              testimonialData[index] = {};
            }
            testimonialData[index][field] = item.contentValue;
          }
        });

        // Patch form values
        this.testimonials.controls.forEach((control, index) => {
          if (testimonialData[index]) {
            control.patchValue({
              text: testimonialData[index].text || '',
              author: testimonialData[index].author || '',
              role: testimonialData[index].role || ''
            });
          }
        });

        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading testimonials', err);
        this.error = 'Failed to load testimonials. Please try again.';
        this.notificationService.showNotification('Failed to load testimonials.', 'error');
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    this.testimonialsForm.markAllAsTouched();
    if (this.testimonialsForm.invalid) {
      this.notificationService.showNotification('Please correct the form errors.', 'error');
      return;
    }

    this.isSaving = true;
    this.error = null;

    const testimonials = this.testimonialsForm.value.testimonials;
    
    // Prepare content items for bulk update
    const contentItems: any[] = [];
    
    testimonials.forEach((testimonial: any, index: number) => {
      const num = index + 1;
      contentItems.push(
        { key: `TESTIMONIAL_${num}_TEXT`, value: testimonial.text, category: 'TESTIMONIAL' },
        { key: `TESTIMONIAL_${num}_AUTHOR`, value: testimonial.author, category: 'TESTIMONIAL' },
        { key: `TESTIMONIAL_${num}_ROLE`, value: testimonial.role, category: 'TESTIMONIAL' }
      );
    });

    // Create or update each content item
    let completedCount = 0;
    const totalCount = contentItems.length;

    contentItems.forEach(item => {
      this.contentService.createOrUpdateContent(item).subscribe({
        next: () => {
          completedCount++;
          if (completedCount === totalCount) {
            this.notificationService.showNotification('Testimonials updated successfully!', 'success');
            this.isSaving = false;
            this.loadTestimonials(); // Reload to get updated data
          }
        },
        error: (err) => {
          console.error('Error saving testimonial', err);
          this.error = err.error?.message || 'Failed to save testimonials.';
          this.notificationService.showNotification(this.error || 'Error saving data', 'error');
          this.isSaving = false;
        }
      });
    });
  }

  onReset(): void {
    if (confirm('Are you sure you want to reset the form? All unsaved changes will be lost.')) {
      this.loadTestimonials();
    }
  }

  getCharacterCount(index: number): number {
    const testimonial = this.testimonials.at(index);
    return testimonial?.get('text')?.value?.length || 0;
  }
}

