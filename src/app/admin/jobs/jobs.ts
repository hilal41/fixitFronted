import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { SkeletonModule } from 'primeng/skeleton';
import { DividerModule } from 'primeng/divider';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService, ConfirmationService } from 'primeng/api';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminJob, AdminJobDetail } from '../../core/models/admin.models';

@Component({
  selector: 'app-jobs',
  imports: [
    FormsModule, DatePipe, CurrencyPipe,
    TableModule, ButtonModule, InputTextModule, SelectModule,
    TagModule, DialogModule, SkeletonModule, DividerModule, ConfirmDialogModule, TooltipModule,
  ],
  templateUrl: './jobs.html',
})
export class JobsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly msg = inject(MessageService);
  private readonly confirm = inject(ConfirmationService);

  jobs = signal<AdminJob[]>([]);
  total = signal(0);
  loading = signal(true);
  page = 1;
  pageSize = 10;

  filterStatus = '';

  detailVisible = signal(false);
  detail = signal<AdminJobDetail | null>(null);
  detailLoading = signal(false);

  statusOptions = [
    { label: 'All Status', value: '' },
    { label: 'Open', value: 'Open' },
    { label: 'InProgress', value: 'InProgress' },
    { label: 'Completed', value: 'Completed' },
    { label: 'Closed', value: 'Closed' },
    { label: 'Cancelled', value: 'Cancelled' },
  ];

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.getJobs({ status: this.filterStatus || undefined, page: this.page, pageSize: this.pageSize }).subscribe({
      next: r => { this.jobs.set(r.items); this.total.set(r.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  onPage(event: { first: number; rows: number }) {
    this.page = Math.floor(event.first / event.rows) + 1;
    this.pageSize = event.rows;
    this.load();
  }

  openDetail(job: AdminJob) {
    this.detailVisible.set(true);
    this.detailLoading.set(true);
    this.api.getJobById(job.id).subscribe({
      next: d => { this.detail.set(d); this.detailLoading.set(false); },
      error: () => this.detailLoading.set(false),
    });
  }

  confirmClose(job: AdminJob) {
    this.confirm.confirm({
      message: `Close job "${job.title}"?`,
      header: 'Close Job',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.api.closeJob(job.id).subscribe({
          next: () => {
            job.status = 'Closed';
            this.msg.add({ severity: 'success', summary: 'Done', detail: 'Job closed' });
          },
          error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'Could not close job' }),
        });
      },
    });
  }

  statusSeverity(status: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    const map: Record<string, 'success' | 'info' | 'warn' | 'danger' | 'secondary'> = {
      Open: 'info', InProgress: 'warn', Completed: 'success', Closed: 'secondary', Cancelled: 'danger',
    };
    return map[status] ?? 'secondary';
  }
}
