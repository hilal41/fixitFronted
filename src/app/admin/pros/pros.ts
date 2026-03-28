import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, CurrencyPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { SkeletonModule } from 'primeng/skeleton';
import { DividerModule } from 'primeng/divider';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminPro, AdminProDetail } from '../../core/models/admin.models';

@Component({
  selector: 'app-pros',
  imports: [
    FormsModule, DecimalPipe, CurrencyPipe,
    TableModule, ButtonModule, InputTextModule, SelectModule,
    TagModule, DialogModule, SkeletonModule, DividerModule, TooltipModule,
  ],
  templateUrl: './pros.html',
})
export class ProsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly msg = inject(MessageService);

  pros = signal<AdminPro[]>([]);
  total = signal(0);
  loading = signal(true);
  page = 1;
  pageSize = 10;

  filterVerified: boolean | null = null;
  filterAvailable: boolean | null = null;

  detailVisible = signal(false);
  detail = signal<AdminProDetail | null>(null);
  detailLoading = signal(false);

  verifiedOptions = [
    { label: 'All', value: null },
    { label: 'Verified', value: true },
    { label: 'Unverified', value: false },
  ];
  availableOptions = [
    { label: 'All', value: null },
    { label: 'Available', value: true },
    { label: 'Unavailable', value: false },
  ];

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.getPros({
      isVerified: this.filterVerified,
      isAvailable: this.filterAvailable,
      page: this.page,
      pageSize: this.pageSize,
    }).subscribe({
      next: r => { this.pros.set(r.items); this.total.set(r.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  onPage(event: { first: number; rows: number }) {
    this.page = Math.floor(event.first / event.rows) + 1;
    this.pageSize = event.rows;
    this.load();
  }

  openDetail(pro: AdminPro) {
    this.detailVisible.set(true);
    this.detailLoading.set(true);
    this.api.getProById(pro.id).subscribe({
      next: d => { this.detail.set(d); this.detailLoading.set(false); },
      error: () => this.detailLoading.set(false),
    });
  }

  verify(pro: AdminPro) {
    this.api.verifyPro(pro.id).subscribe({
      next: () => {
        pro.isVerified = true;
        this.msg.add({ severity: 'success', summary: 'Verified', detail: `${pro.userName} verified` });
      },
      error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'Could not verify pro' }),
    });
  }

  unverify(pro: AdminPro) {
    this.api.unverifyPro(pro.id).subscribe({
      next: () => {
        pro.isVerified = false;
        this.msg.add({ severity: 'warn', summary: 'Unverified', detail: `${pro.userName} unverified` });
      },
      error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'Could not unverify pro' }),
    });
  }
}
