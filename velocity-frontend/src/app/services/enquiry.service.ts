import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface ContactEnquiry {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface CoachingEnquiry {
  name: string;
  email: string;
  phone: string;
  skillLevel: string;
  preferredDays?: string[];
  preferredTimeSlot?: string;
  message?: string;
}

export interface MembershipEnquiry {
  name: string;
  email: string;
  phone: string;
  membershipTypeId: number;
  message?: string;
}

export interface EnquiryResponse {
  success: boolean;
  message: string;
  enquiryId?: number;
}

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {
  private readonly API_URL = `${environment.apiUrl}/enquiries`;

  constructor(private http: HttpClient) {}

  /**
   * Submit contact enquiry
   */
  submitContactEnquiry(enquiry: ContactEnquiry): Observable<EnquiryResponse> {
    return this.http.post<EnquiryResponse>(`${this.API_URL}/contact`, enquiry);
  }

  /**
   * Submit coaching enquiry
   */
  submitCoachingEnquiry(enquiry: CoachingEnquiry): Observable<EnquiryResponse> {
    return this.http.post<EnquiryResponse>(`${this.API_URL}/coaching`, enquiry);
  }

  /**
   * Submit membership enquiry
   */
  submitMembershipEnquiry(enquiry: MembershipEnquiry): Observable<EnquiryResponse> {
    return this.http.post<EnquiryResponse>(`${this.API_URL}/membership`, enquiry);
  }
}

