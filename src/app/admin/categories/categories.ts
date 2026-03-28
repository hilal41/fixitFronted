import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { DialogModule } from 'primeng/dialog';
import { SkeletonModule } from 'primeng/skeleton';
import { ToggleButtonModule } from 'primeng/togglebutton';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService } from 'primeng/api';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminCategory } from '../../core/models/admin.models';

@Component({
  selector: 'app-categories',
  imports: [
    FormsModule, TableModule, ButtonModule, InputTextModule,
    TagModule, DialogModule, SkeletonModule, ToggleButtonModule, TooltipModule,
  ],
  templateUrl: './categories.html',
})
export class CategoriesPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly msg = inject(MessageService);

  categories = signal<AdminCategory[]>([]);
  loading = signal(true);

  dialogVisible = signal(false);
  dialogMode: 'add' | 'edit' = 'add';
  editingId: number | null = null;
  formName = '';
  formIcon = '';
  saving = signal(false);

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.getCategories().subscribe({
      next: c => { this.categories.set(c); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  openAdd() {
    this.dialogMode = 'add';
    this.editingId = null;
    this.formName = '';
    this.formIcon = '';
    this.dialogVisible.set(true);
  }

  openEdit(cat: AdminCategory) {
    this.dialogMode = 'edit';
    this.editingId = cat.id;
    this.formName = cat.name;
    this.formIcon = cat.icon;
    this.dialogVisible.set(true);
  }

  save() {
    if (!this.formName.trim()) return;
    this.saving.set(true);

    const onSuccess = () => {
      this.msg.add({ severity: 'success', summary: 'Saved', detail: `Category ${this.dialogMode === 'add' ? 'created' : 'updated'}` });
      this.saving.set(false);
      this.dialogVisible.set(false);
      this.load();
    };
    const onError = (err: { error?: { message?: string } }) => {
      this.saving.set(false);
      const detail = err?.error?.message ?? 'Could not save category';
      this.msg.add({ severity: 'error', summary: 'Error', detail });
    };

    if (this.dialogMode === 'add') {
      this.api.createCategory({ name: this.formName.trim(), icon: this.formIcon.trim() })
        .subscribe({ next: onSuccess, error: onError });
    } else {
      this.api.updateCategory(this.editingId!, { name: this.formName.trim(), icon: this.formIcon.trim() })
        .subscribe({ next: onSuccess, error: onError });
    }
  }

  toggle(cat: AdminCategory) {
    this.api.toggleCategory(cat.id).subscribe({
      next: r => {
        cat.isActive = r.isActive;
        this.msg.add({ severity: 'info', summary: 'Updated', detail: `Category ${r.isActive ? 'activated' : 'deactivated'}` });
      },
      error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'Could not toggle category' }),
    });
  }
}
