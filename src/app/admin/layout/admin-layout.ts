import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { AvatarModule } from 'primeng/avatar';
import { AuthService } from '../../core/services/auth.service';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ButtonModule, AvatarModule],
  templateUrl: './admin-layout.html',
})
export class AdminLayout {
  private readonly auth = inject(AuthService);

  sidebarCollapsed = signal(false);

  navItems: NavItem[] = [
    { label: 'Dashboard',    icon: 'pi-home',        route: '/admin/dashboard' },
    { label: 'Users',        icon: 'pi-users',       route: '/admin/users' },
    { label: 'Professionals',icon: 'pi-briefcase',   route: '/admin/pros' },
    { label: 'Jobs',         icon: 'pi-file-edit',   route: '/admin/jobs' },
    { label: 'Appointments', icon: 'pi-calendar',    route: '/admin/appointments' },
    { label: 'Reviews',      icon: 'pi-star',        route: '/admin/reviews' },
    { label: 'Payments',     icon: 'pi-credit-card', route: '/admin/payments' },
    { label: 'Categories',   icon: 'pi-tags',        route: '/admin/categories' },
    { label: 'Audit Logs',   icon: 'pi-list',        route: '/admin/audit-logs' },
  ];

  toggleSidebar() {
    this.sidebarCollapsed.update(v => !v);
  }

  logout() {
    this.auth.logout();
  }
}
