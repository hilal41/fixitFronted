import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, CurrencyPipe, DecimalPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { MessageService } from 'primeng/api';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminPayment, PaymentSummary } from '../../core/models/admin.models';

@Component({
  selector: 'app-payments',
  imports: [
    FormsModule, DatePipe, CurrencyPipe, DecimalPipe,
    TableModule, ButtonModule, SelectModule, TagModule, SkeletonModule,
  ],
  templateUrl: './payments.html',
})
export class PaymentsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly msg = inject(MessageService);

  payments = signal<AdminPayment[]>([]);
  total = signal(0);
  loading = signal(true);
  summary = signal<PaymentSummary | null>(null);
  summaryLoading = signal(true);
  page = 1;
  pageSize = 10;

  filterStatus = '';
  filterMethod = '';

  statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Paid', value: 'Paid' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Failed', value: 'Failed' },
    { label: 'Refunded', value: 'Refunded' },
  ];

  methodOptions = [
    { label: 'All Methods', value: '' },
    { label: 'Card', value: 'Card' },
    { label: 'Cash', value: 'Cash' },
    { label: 'Bank Transfer', value: 'BankTransfer' },
  ];

  ngOnInit() {
    this.load();
    this.api.getPaymentSummary().subscribe({
      next: s => { this.summary.set(s); this.summaryLoading.set(false); },
      error: () => this.summaryLoading.set(false),
    });
  }

  load() {
    this.loading.set(true);
    this.api.getPayments({
      status: this.filterStatus || undefined,
      method: this.filterMethod || undefined,
      page: this.page,
      pageSize: this.pageSize,
    }).subscribe({
      next: r => { this.payments.set(r.items); this.total.set(r.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  onPage(event: { first: number; rows: number }) {
    this.page = Math.floor(event.first / event.rows) + 1;
    this.pageSize = event.rows;
    this.load();
  }

  statusSeverity(status: string): 'success' | 'warn' | 'danger' | 'secondary' {
    const map: Record<string, 'success' | 'warn' | 'danger' | 'secondary'> = {
      Paid: 'success', Pending: 'warn', Failed: 'danger', Refunded: 'secondary',
    };
    return map[status] ?? 'secondary';
  }

  monthName(month: number): string {
    return new Date(2000, month - 1).toLocaleString('default', { month: 'short' });
  }
}
