import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./auth/login/login').then(m => m.LoginComponent),
  },
  {
    path: 'admin',
    loadComponent: () => import('./admin/layout/admin-layout').then(m => m.AdminLayout),
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        loadComponent: () => import('./admin/dashboard/dashboard').then(m => m.DashboardPage),
      },
      {
        path: 'users',
        loadComponent: () => import('./admin/users/users').then(m => m.UsersPage),
      },
      {
        path: 'pros',
        loadComponent: () => import('./admin/pros/pros').then(m => m.ProsPage),
      },
      {
        path: 'jobs',
        loadComponent: () => import('./admin/jobs/jobs').then(m => m.JobsPage),
      },
      {
        path: 'appointments',
        loadComponent: () => import('./admin/appointments/appointments').then(m => m.AppointmentsPage),
      },
      {
        path: 'reviews',
        loadComponent: () => import('./admin/reviews/reviews').then(m => m.ReviewsPage),
      },
      {
        path: 'payments',
        loadComponent: () => import('./admin/payments/payments').then(m => m.PaymentsPage),
      },
      {
        path: 'categories',
        loadComponent: () => import('./admin/categories/categories').then(m => m.CategoriesPage),
      },
      {
        path: 'audit-logs',
        loadComponent: () => import('./admin/audit-logs/audit-logs').then(m => m.AuditLogsPage),
      },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
