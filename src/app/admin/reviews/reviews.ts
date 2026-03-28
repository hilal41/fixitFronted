import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { SelectModule } from 'primeng/select';
import { SkeletonModule } from 'primeng/skeleton';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { TooltipModule } from 'primeng/tooltip';
import { MessageService, ConfirmationService } from 'primeng/api';
import { AdminApiService } from '../../core/services/admin-api.service';
import { AdminReview } from '../../core/models/admin.models';

@Component({
  selector: 'app-reviews',
  imports: [
    FormsModule, DatePipe,
    TableModule, ButtonModule, SelectModule, SkeletonModule, ConfirmDialogModule, TooltipModule,
  ],
  templateUrl: './reviews.html',
})
export class ReviewsPage implements OnInit {
  private readonly api = inject(AdminApiService);
  private readonly msg = inject(MessageService);
  private readonly confirm = inject(ConfirmationService);

  reviews = signal<AdminReview[]>([]);
  total = signal(0);
  loading = signal(true);
  page = 1;
  pageSize = 10;

  filterRating: number | null = null;

  ratingOptions = [
    { label: 'All Ratings', value: null },
    { label: '5 Stars', value: 5 },
    { label: '4 Stars', value: 4 },
    { label: '3 Stars', value: 3 },
    { label: '2 Stars', value: 2 },
    { label: '1 Star', value: 1 },
  ];

  stars = [1, 2, 3, 4, 5];

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.api.getReviews({ rating: this.filterRating, page: this.page, pageSize: this.pageSize }).subscribe({
      next: r => { this.reviews.set(r.items); this.total.set(r.total); this.loading.set(false); },
      error: () => this.loading.set(false),
    });
  }

  onPage(event: { first: number; rows: number }) {
    this.page = Math.floor(event.first / event.rows) + 1;
    this.pageSize = event.rows;
    this.load();
  }

  confirmDelete(review: AdminReview) {
    this.confirm.confirm({
      message: `Delete this review by ${review.customerName}?`,
      header: 'Delete Review',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.api.deleteReview(review.id).subscribe({
          next: () => {
            this.msg.add({ severity: 'success', summary: 'Deleted', detail: 'Review removed' });
            this.load();
          },
          error: () => this.msg.add({ severity: 'error', summary: 'Error', detail: 'Could not delete review' }),
        });
      },
    });
  }

  starsArray(n: number): number[] {
    return Array.from({ length: n }, (_, i) => i + 1);
  }
}
