import { Component, inject, signal, OnInit } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { CardModule } from 'primeng/card';
import { SkeletonModule } from 'primeng/skeleton';
import { TagModule } from 'primeng/tag';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminDashboardData } from '../../core/models/admin.models';

interface StatCard {
  label: string;
  value: keyof AdminDashboardData;
  icon: string;
  color: string;
  bg: string;
  isCurrency?: boolean;
}

@Component({
  selector: 'app-dashboard',
  imports: [CardModule, SkeletonModule, TagModule, CurrencyPipe, DecimalPipe],
  templateUrl: './dashboard.html',
})
export class DashboardPage implements OnInit {
  private readonly api = inject(AdminApiService);

  data = signal<AdminDashboardData | null>(null);
  loading = signal(true);

  statCards: StatCard[] = [
    { label: 'Total Users',           value: 'totalUsers',          icon: 'pi-users',       color: 'text-blue-600',   bg: 'bg-blue-50' },
    { label: 'Total Professionals',   value: 'totalPros',           icon: 'pi-briefcase',   color: 'text-violet-600', bg: 'bg-violet-50' },
    { label: 'Total Jobs',            value: 'totalJobs',           icon: 'pi-file-edit',   color: 'text-amber-600',  bg: 'bg-amber-50' },
    { label: 'Total Appointments',    value: 'totalAppointments',   icon: 'pi-calendar',    color: 'text-green-600',  bg: 'bg-green-50' },
    { label: 'Total Revenue',         value: 'totalRevenue',        icon: 'pi-dollar',      color: 'text-emerald-600',bg: 'bg-emerald-50', isCurrency: true },
    { label: 'New Users Today',       value: 'newUsersToday',       icon: 'pi-user-plus',   color: 'text-sky-600',    bg: 'bg-sky-50' },
    { label: 'Active Jobs',           value: 'activeJobs',          icon: 'pi-bolt',        color: 'text-orange-600', bg: 'bg-orange-50' },
    { label: 'Pending Verifications', value: 'pendingVerifications',icon: 'pi-shield',      color: 'text-red-600',    bg: 'bg-red-50' },
    { label: 'Pending Appointments',  value: 'pendingAppointments', icon: 'pi-clock',       color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  ngOnInit() {
    this.api.getDashboard().subscribe({
      next: d => { this.data.set(d); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  getValue(card: StatCard): number {
    return (this.data()?.[card.value] as number) ?? 0;
  }
}
