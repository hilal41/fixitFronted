import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { DialogModule } from 'primeng/dialog';
import { TooltipModule } from 'primeng/tooltip';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminAuditLog } from '../../core/models/admin.models';

@Component({
  selector: 'app-audit-logs',
  imports: [
    FormsModule, DatePipe,
    TableModule, ButtonModule, InputTextModule, TagModule, SkeletonModule, DialogModule, TooltipModule,
  ],
  templateUrl: './audit-logs.html',
})
export class AuditLogsPage implements OnInit {
  private readonly api = inject(AdminApiService);

  logs = signal<AdminAuditLog[]>([]);
  total = signal(0);
  loading = signal(true);
  page = 1;
  pageSize = 15;

  filterAction = '';
  filterTargetType = '';

  detailVisible = signal(false);
  selectedLog = signal<AdminAuditLog | null>(null);

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.getAuditLogs({
      action: this.filterAction || undefined,
      targetType: this.filterTargetType || undefined,
      page: this.page,
      pageSize: this.pageSize,
    }).subscribe({
      next: r => { this.logs.set(r.items); this.total.set(r.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  onPage(event: { first: number; rows: number }) {
    this.page = Math.floor(event.first / event.rows) + 1;
    this.pageSize = event.rows;
    this.load();
  }

  openLog(log: AdminAuditLog) {
    this.selectedLog.set(log);
    this.detailVisible.set(true);
  }

  actionSeverity(action: string): 'success' | 'info' | 'warn' | 'danger' | 'secondary' {
    const lc = action.toLowerCase();
    if (lc.includes('delete') || lc.includes('remove') || lc.includes('ban')) return 'danger';
    if (lc.includes('create') || lc.includes('add') || lc.includes('verify')) return 'success';
    if (lc.includes('update') || lc.includes('edit') || lc.includes('toggle')) return 'warn';
    return 'info';
  }
}
