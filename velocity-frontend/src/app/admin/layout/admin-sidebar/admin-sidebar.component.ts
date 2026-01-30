import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route?: string;  // Optional when item has children
  badge?: string;
  badgeClass?: string;
  children?: NavItem[];
}

@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './admin-sidebar.component.html',
  styleUrls: ['./admin-sidebar.component.scss']
})
export class AdminSidebarComponent implements OnInit {
  @Input() isOpen = false;
  isSuperAdmin = false;
  filteredNavItems: NavItem[] = [];

  constructor(private authService: AuthService) {}
  
  navItems: NavItem[] = [
    {
      label: 'Dashboard',
      icon: 'bi-speedometer2',
      route: '/admin/dashboard'
    },
    {
      label: 'Bookings',
      icon: 'bi-calendar-check',
      route: '/admin/bookings',
      badge: 'New',
      badgeClass: 'bg-primary'
    },
    {
      label: 'Courts',
      icon: 'bi-grid-3x3',
      route: '/admin/courts'
    },
    {
      label: 'Admin Users',
      icon: 'bi-shield-lock',
      route: '/admin/settings/admins'
    },
    {
      label: 'Content Management',
      icon: 'bi-folder',
      route: '/admin/content',
      children: [
        {
          label: 'Gallery',
          icon: 'bi-images',
          route: '/admin/content/gallery'
        },
        {
          label: 'Contact & Hours',
          icon: 'bi-geo-alt',
          route: '/admin/content/contact-hours'
        },
        {
          label: 'Testimonials',
          icon: 'bi-chat-quote',
          route: '/admin/content/testimonials'
        },
        {
          label: 'Social & Footer',
          icon: 'bi-share',
          route: '/admin/content/social-footer'
        }
      ]
    },
    // Reports section removed - components not implemented yet
    // Settings section removed - components not implemented yet
  ];

  expandedItems: Set<string> = new Set();

  ngOnInit() {
    const admin = this.authService.getCurrentAdmin();
    this.isSuperAdmin = admin?.role === 'SUPER_ADMIN';
    
    // Filter nav items once during initialization
    this.filteredNavItems = this.navItems
      .map(item => {
        // Filter out top-level "Admin Users" for non-super admins
        if (item.label === 'Admin Users' && !this.isSuperAdmin) {
          return null;
        }
        
        // Handle items with children
        if (item.children) {
          const filteredChildren = item.children.filter(child => {
            // Only show "Admin Users" to SUPER_ADMIN (if it was still in Settings)
            if (child.label === 'Admin Users') {
              return this.isSuperAdmin;
            }
            return true;
          });
          
          // If no children left after filtering, hide the parent
          if (filteredChildren.length === 0) {
            return null;
          }
          
          return { ...item, children: filteredChildren };
        }
        
        return item;
      })
      .filter(item => item !== null) as NavItem[];
  }

  toggleExpand(label: string): void {
    if (this.expandedItems.has(label)) {
      this.expandedItems.delete(label);
    } else {
      this.expandedItems.add(label);
    }
  }

  isExpanded(label: string): boolean {
    return this.expandedItems.has(label);
  }
}
