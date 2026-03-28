import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import {
  AdminDashboardData,
  AdminUser,
  AdminUserDetail,
  AdminPro,
  AdminProDetail,
  AdminJob,
  AdminJobDetail,
  AdminAppointment,
  AdminAppointmentDetail,
  AdminReview,
  AdminPayment,
  PaymentSummary,
  AdminCategory,
  AdminAuditLog,
  PagedResult,
} from '../models/admin.models';

@Injectable({ providedIn: 'root' })
export class AdminApiService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiBaseUrl}/api/admin`;

  // ── Dashboard ────────────────────────────────────────────────────────────
  getDashboard() {
    return this.http.get<AdminDashboardData>(`${this.base}/dashboard`);
  }

  // ── Users ────────────────────────────────────────────────────────────────
  getUsers(params: { role?: string; search?: string; isActive?: boolean | null; page?: number; pageSize?: number }) {
    let p = new HttpParams();
    if (params.role) p = p.set('role', params.role);
    if (params.search) p = p.set('search', params.search);
    if (params.isActive != null) p = p.set('isActive', String(params.isActive));
    if (params.page != null) p = p.set('page', String(params.page));
    if (params.pageSize != null) p = p.set('pageSize', String(params.pageSize));
    return this.http.get<PagedResult<AdminUser>>(`${this.base}/users`, { params: p });
  }

  getUserById(id: string) {
    return this.http.get<AdminUserDetail>(`${this.base}/users/${id}`);
  }

  toggleUserActive(id: string) {
    return this.http.put<{ isActive: boolean }>(`${this.base}/users/${id}/toggle-active`, {});
  }

  updateUserRole(id: string, role: string) {
    return this.http.put<{ message: string; role: string }>(`${this.base}/users/${id}/role`, { role });
  }

  deleteUser(id: string) {
    return this.http.delete<{ message: string }>(`${this.base}/users/${id}`);
  }

  // ── Pros ─────────────────────────────────────────────────────────────────
  getPros(params: { isVerified?: boolean | null; isAvailable?: boolean | null; categoryId?: number | null; page?: number; pageSize?: number }) {
    let p = new HttpParams();
    if (params.isVerified != null) p = p.set('isVerified', String(params.isVerified));
    if (params.isAvailable != null) p = p.set('isAvailable', String(params.isAvailable));
    if (params.categoryId != null) p = p.set('categoryId', String(params.categoryId));
    if (params.page != null) p = p.set('page', String(params.page));
    if (params.pageSize != null) p = p.set('pageSize', String(params.pageSize));
    return this.http.get<PagedResult<AdminPro>>(`${this.base}/pros`, { params: p });
  }

  getProById(id: string) {
    return this.http.get<AdminProDetail>(`${this.base}/pros/${id}`);
  }

  verifyPro(id: string) {
    return this.http.put<{ message: string }>(`${this.base}/pros/${id}/verify`, {});
  }

  unverifyPro(id: string) {
    return this.http.put<{ message: string }>(`${this.base}/pros/${id}/unverify`, {});
  }

  // ── Jobs ─────────────────────────────────────────────────────────────────
  getJobs(params: { status?: string; categoryId?: number | null; page?: number; pageSize?: number }) {
    let p = new HttpParams();
    if (params.status) p = p.set('status', params.status);
    if (params.categoryId != null) p = p.set('categoryId', String(params.categoryId));
    if (params.page != null) p = p.set('page', String(params.page));
    if (params.pageSize != null) p = p.set('pageSize', String(params.pageSize));
    return this.http.get<PagedResult<AdminJob>>(`${this.base}/jobs`, { params: p });
  }

  getJobById(id: string) {
    return this.http.get<AdminJobDetail>(`${this.base}/jobs/${id}`);
  }

  closeJob(id: string) {
    return this.http.put<{ message: string }>(`${this.base}/jobs/${id}/close`, {});
  }

  // ── Appointments ─────────────────────────────────────────────────────────
  getAppointments(params: { status?: string; from?: string; to?: string; page?: number; pageSize?: number }) {
    let p = new HttpParams();
    if (params.status) p = p.set('status', params.status);
    if (params.from) p = p.set('from', params.from);
    if (params.to) p = p.set('to', params.to);
    if (params.page != null) p = p.set('page', String(params.page));
    if (params.pageSize != null) p = p.set('pageSize', String(params.pageSize));
    return this.http.get<PagedResult<AdminAppointment>>(`${this.base}/appointments`, { params: p });
  }

  getAppointmentById(id: string) {
    return this.http.get<AdminAppointmentDetail>(`${this.base}/appointments/${id}`);
  }

  // ── Reviews ──────────────────────────────────────────────────────────────
  getReviews(params: { proId?: string; rating?: number | null; page?: number; pageSize?: number }) {
    let p = new HttpParams();
    if (params.proId) p = p.set('proId', params.proId);
    if (params.rating != null) p = p.set('rating', String(params.rating));
    if (params.page != null) p = p.set('page', String(params.page));
    if (params.pageSize != null) p = p.set('pageSize', String(params.pageSize));
    return this.http.get<PagedResult<AdminReview>>(`${this.base}/reviews`, { params: p });
  }

  deleteReview(id: string) {
    return this.http.delete<void>(`${this.base}/reviews/${id}`);
  }

  // ── Payments ─────────────────────────────────────────────────────────────
  getPayments(params: { status?: string; method?: string; page?: number; pageSize?: number }) {
    let p = new HttpParams();
    if (params.status) p = p.set('status', params.status);
    if (params.method) p = p.set('method', params.method);
    if (params.page != null) p = p.set('page', String(params.page));
    if (params.pageSize != null) p = p.set('pageSize', String(params.pageSize));
    return this.http.get<PagedResult<AdminPayment>>(`${this.base}/payments`, { params: p });
  }

  getPaymentSummary() {
    return this.http.get<PaymentSummary>(`${this.base}/payments/summary`);
  }

  // ── Categories ────────────────────────────────────────────────────────────
  getCategories() {
    return this.http.get<AdminCategory[]>(`${this.base}/categories`);
  }

  createCategory(body: { name: string; icon: string }) {
    return this.http.post<{ id: number }>(`${this.base}/categories`, body);
  }

  updateCategory(id: number, body: { name: string; icon: string }) {
    return this.http.put<{ message: string }>(`${this.base}/categories/${id}`, body);
  }

  toggleCategory(id: number) {
    return this.http.put<{ isActive: boolean }>(`${this.base}/categories/${id}/toggle`, {});
  }

  // ── Audit Logs ────────────────────────────────────────────────────────────
  getAuditLogs(params: { action?: string; targetType?: string; page?: number; pageSize?: number }) {
    let p = new HttpParams();
    if (params.action) p = p.set('action', params.action);
    if (params.targetType) p = p.set('targetType', params.targetType);
    if (params.page != null) p = p.set('page', String(params.page));
    if (params.pageSize != null) p = p.set('pageSize', String(params.pageSize));
    return this.http.get<PagedResult<AdminAuditLog>>(`${this.base}/audit-logs`, { params: p });
  }
}
