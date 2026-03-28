import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe, DecimalPipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { SkeletonModule } from 'primeng/skeleton';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DividerModule } from 'primeng/divider';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService, ConfirmationService } from 'primeng/api';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminUser, AdminUserDetail } from '../../core/models/admin.models';

@Component({
  selector: 'app-users',
  imports: [
    FormsModule, DatePipe, DecimalPipe, TableModule, ButtonModule, InputTextModule,
    SelectModule, TagModule, DialogModule, SkeletonModule, ConfirmDialogModule, DividerModule, TooltipModule,
  ],
  templateUrl: './users.html',
})
export class UsersPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly msg = inject(MessageService);
  private readonly confirm = inject(ConfirmationService);

  users = signal<AdminUser[]>([]);
  total = signal(0);
  loading = signal(true);
  page = 1;
  pageSize = 10;

  searchTerm = '';
  filterRole = '';
  filterActive: boolean | null = null;

  detailVisible = signal(false);
  detail = signal<AdminUserDetail | null>(null);
  detailLoading = signal(false);

  roleOptions = [
    { label: 'All Roles', value: '' },
    { label: 'Customer', value: 'Customer' },
    { label: 'Pro', value: 'Pro' },
    { label: 'Admin', value: 'Admin' },
  ];

  activeOptions = [
    { label: 'All Status', value: null },
    { label: 'Active', value: true },
    { label: 'Inactive', value: false },
  ];

  roleUpdateOptions = [
    { label: 'Customer', value: 'Customer' },
    { label: 'Pro', value: 'Pro' },
    { label: 'Admin', value: 'Admin' },
  ];

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.getUsers({
      search: this.searchTerm || undefined,
      role: this.filterRole || undefined,
      isActive: this.filterActive,
      page: this.page,
      pageSize: this.pageSize,
    }).subscribe({
      next: r => { this.users.set(r.items); this.total.set(r.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  onPage(event: { first: number; rows: number }) {
    this.page = Math.floor(event.first / event.rows) + 1;
    this.pageSize = event.rows;
    this.load();
  }

  openDetail(user: AdminUser) {
    this.detailVisible.set(true);
    this.detailLoading.set(true);
    this.api.getUserById(user.id).subscribe({
      next: d => { this.detail.set(d); this.detailLoading.set(false); },
      error: () => this.detailLoading.set(false),
    });
  }

  toggleActive(user: AdminUser) {
    this.api.toggleUserActive(user.id).subscribe({
      next: r => {
        user.isActive = r.isActive;
        this.msg.add({ severity: 'success', summary: 'Updated', detail: `User ${r.isActive ? 'activated' : 'deactivated'}` });
      },
      error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'Could not update user status' }),
    });
  }

  confirmDelete(user: AdminUser) {
    this.confirm.confirm({
      message: `Deactivate user "${user.fullName}"?`,
      header: 'Confirm',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.api.deleteUser(user.id).subscribe({
          next: () => {
            this.msg.add({ severity: 'success', summary: 'Done', detail: 'User deactivated' });
            this.load();
          },
          error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'Could not delete user' }),
        });
      },
    });
  }

  roleSeverity(role: string): 'info' | 'success' | 'warn' | 'danger' | 'secondary' {
    return role === 'Admin' ? 'danger' : role === 'Pro' ? 'info' : 'secondary';
  }
}
