import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { SkeletonModule } from 'primeng/skeleton';
import { DividerModule } from 'primeng/divider';
import { DatePickerModule } from 'primeng/datepicker';
import { MessageService } from 'primeng/api';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminAppointment, AdminAppointmentDetail } from '../../core/models/admin.models';

@Component({
  selector: 'app-appointments',
  imports: [
    FormsModule, DatePipe, CurrencyPipe,
    TableModule, ButtonModule, SelectModule, TagModule,
    DialogModule, SkeletonModule, DividerModule, DatePickerModule,
  ],
  templateUrl: './appointments.html',
})
export class AppointmentsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly msg = inject(MessageService);

  appointments = signal<AdminAppointment[]>([]);
  total = signal(0);
  loading = signal(true);
  page = 1;
  pageSize = 10;

  filterStatus = '';
  filterFrom: Date | null = null;
  filterTo: Date | null = null;

  detailVisible = signal(false);
  detail = signal<AdminAppointmentDetail | null>(null);
  detailLoading = signal(false);

  statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Confirmed', value: 'Confirmed' },
    { label: 'InProgress', value: 'InProgress' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Cancelled', value: 'Cancelled' },
  ];

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.getAppointments({
      status: this.filterStatus || undefined,
      from: this.filterFrom?.toISOString().split('T')[0],
      to: this.filterTo?.toISOString().split('T')[0],
      page: this.page,
      pageSize: this.pageSize,
    }).subscribe({
      next: r => { this.appointments.set(r.items); this.total.set(r.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  onPage(event: { first: number; rows: number }) {
    this.page = Math.floor(event.first / event.rows) + 1;
    this.pageSize = event.rows;
    this.load();
  }

  openDetail(appt: AdminAppointment) {
    this.detailVisible.set(true);
    this.detailLoading.set(true);
    this.api.getAppointmentById(appt.id).subscribe({
      next: d => { this.detail.set(d); this.detailLoading.set(false); },
      error: () => this.detailLoading.set(false),
    });
  }

  statusSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    const map: Record<string, 'success' | 'info' | 'warn' | 'danger' | 'secondary'> = {
      Pending: 'warn', Confirmed: 'info', InProgress: 'info', Completed: 'success', Cancelled: 'danger',
    };
    return map[status] ?? 'secondary';
  }

  paymentSeverity(status: string): 'success' | 'warn' | 'danger' | 'secondary' {
    const map: Record<string, 'success' | 'warn' | 'danger' | 'secondary'> = {
      Paid: 'success', Pending: 'warn', Refunded: 'danger', Failed: 'danger',
    };
    return map[status] ?? 'secondary';
  }
}
