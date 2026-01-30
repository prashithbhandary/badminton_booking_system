import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AdminContentService } from '../../../services/admin-content.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { ContentItem } from '../../../../services/content.service';

@Component({
  selector: 'app-social-footer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './social-footer.component.html',
  styleUrls: ['./social-footer.component.scss']
})
export class SocialFooterComponent implements OnInit {
  socialFooterForm!: FormGroup;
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
    this.loadSocialFooterData();
  }

  initForm(): void {
    this.socialFooterForm = this.fb.group({
      // Social Media URLs
      facebookUrl: ['', [Validators.pattern(/^https?:\/\/.+/)]],
      instagramUrl: ['', [Validators.pattern(/^https?:\/\/.+/)]],
      twitterUrl: ['', [Validators.pattern(/^https?:\/\/.+/)]],
      youtubeUrl: ['', [Validators.pattern(/^https?:\/\/.+/)]],
      whatsappNumber: ['', [Validators.pattern(/^[0-9+\-\s()]+$/)]],
      
      // WhatsApp Message Template
      whatsappMessage: ['', [Validators.maxLength(500)]],
      
      // Footer Content
      companyName: ['', [Validators.required, Validators.maxLength(100)]],
      companyTagline: ['', [Validators.maxLength(200)]],
      copyrightText: ['', [Validators.required, Validators.maxLength(200)]],
      
      // Final CTA (Call-to-Action)
      ctaTitle: ['', [Validators.maxLength(100)]],
      ctaSubtitle: ['', [Validators.maxLength(200)]],
      ctaButton: ['', [Validators.maxLength(50)]]
    });
  }

  loadSocialFooterData(): void {
    this.isLoading = true;
    this.error = null;

    // Fetch all social and footer related content
    this.contentService.getAllContent().subscribe({
      next: (items: ContentItem[]) => {
        // Map content items to form fields
        items.forEach(item => {
          switch(item.contentKey) {
            // Social Media
            case 'SOCIAL_FACEBOOK_URL':
              this.socialFooterForm.patchValue({ facebookUrl: item.contentValue });
              break;
            case 'SOCIAL_INSTAGRAM_URL':
              this.socialFooterForm.patchValue({ instagramUrl: item.contentValue });
              break;
            case 'SOCIAL_TWITTER_URL':
              this.socialFooterForm.patchValue({ twitterUrl: item.contentValue });
              break;
            case 'SOCIAL_YOUTUBE_URL':
              this.socialFooterForm.patchValue({ youtubeUrl: item.contentValue });
              break;
            case 'SOCIAL_WHATSAPP_NUMBER':
              this.socialFooterForm.patchValue({ whatsappNumber: item.contentValue });
              break;
            case 'WHATSAPP_MESSAGE_TEMPLATE':
              this.socialFooterForm.patchValue({ whatsappMessage: item.contentValue });
              break;
            
            // Footer
            case 'FOOTER_COMPANY_NAME':
              this.socialFooterForm.patchValue({ companyName: item.contentValue });
              break;
            case 'FOOTER_COMPANY_TAGLINE':
              this.socialFooterForm.patchValue({ companyTagline: item.contentValue });
              break;
            case 'FOOTER_COPYRIGHT_TEXT':
              this.socialFooterForm.patchValue({ copyrightText: item.contentValue });
              break;
            
            // CTA
            case 'FINAL_CTA_TITLE':
              this.socialFooterForm.patchValue({ ctaTitle: item.contentValue });
              break;
            case 'FINAL_CTA_SUBTITLE':
              this.socialFooterForm.patchValue({ ctaSubtitle: item.contentValue });
              break;
            case 'FINAL_CTA_BUTTON':
              this.socialFooterForm.patchValue({ ctaButton: item.contentValue });
              break;
          }
        });
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading social/footer data', err);
        this.error = 'Failed to load social media and footer information. Please try again.';
        this.notificationService.showNotification('Failed to load data.', 'error');
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    this.socialFooterForm.markAllAsTouched();
    if (this.socialFooterForm.invalid) {
      this.notificationService.showNotification('Please correct the form errors.', 'error');
      return;
    }

    this.isSaving = true;
    this.error = null;

    const formValues = this.socialFooterForm.value;
    
    // Prepare content items for bulk update
    const contentItems: any[] = [
      // Social Media
      { key: 'SOCIAL_FACEBOOK_URL', value: formValues.facebookUrl || '', category: 'SOCIAL' },
      { key: 'SOCIAL_INSTAGRAM_URL', value: formValues.instagramUrl || '', category: 'SOCIAL' },
      { key: 'SOCIAL_TWITTER_URL', value: formValues.twitterUrl || '', category: 'SOCIAL' },
      { key: 'SOCIAL_YOUTUBE_URL', value: formValues.youtubeUrl || '', category: 'SOCIAL' },
      { key: 'SOCIAL_WHATSAPP_NUMBER', value: formValues.whatsappNumber || '', category: 'SOCIAL' },
      { key: 'WHATSAPP_MESSAGE_TEMPLATE', value: formValues.whatsappMessage || '', category: 'SOCIAL' },
      
      // Footer
      { key: 'FOOTER_COMPANY_NAME', value: formValues.companyName, category: 'FOOTER' },
      { key: 'FOOTER_COMPANY_TAGLINE', value: formValues.companyTagline || '', category: 'FOOTER' },
      { key: 'FOOTER_COPYRIGHT_TEXT', value: formValues.copyrightText, category: 'FOOTER' },
      
      // CTA
      { key: 'FINAL_CTA_TITLE', value: formValues.ctaTitle || '', category: 'CTA' },
      { key: 'FINAL_CTA_SUBTITLE', value: formValues.ctaSubtitle || '', category: 'CTA' },
      { key: 'FINAL_CTA_BUTTON', value: formValues.ctaButton || '', category: 'CTA' }
    ];

    // Create or update each content item
    let completedCount = 0;
    const totalCount = contentItems.length;

    contentItems.forEach(item => {
      this.contentService.createOrUpdateContent(item).subscribe({
        next: () => {
          completedCount++;
          if (completedCount === totalCount) {
            this.notificationService.showNotification('Social & Footer content updated successfully!', 'success');
            this.isSaving = false;
            this.loadSocialFooterData(); // Reload to get updated data
          }
        },
        error: (err) => {
          console.error('Error saving content item', err);
          this.error = err.error?.message || 'Failed to save social/footer information.';
          this.notificationService.showNotification(this.error || 'Error saving data', 'error');
          this.isSaving = false;
        }
      });
    });
  }

  onReset(): void {
    if (confirm('Are you sure you want to reset the form? All unsaved changes will be lost.')) {
      this.loadSocialFooterData();
    }
  }

  generateWhatsAppPreviewLink(): string {
    const number = this.socialFooterForm.get('whatsappNumber')?.value || '';
    const message = this.socialFooterForm.get('whatsappMessage')?.value || 'Hello! I would like to know more about your badminton courts.';
    return `https://wa.me/${number.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
  }
}

