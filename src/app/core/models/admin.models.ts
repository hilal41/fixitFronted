export interface PagedResult<T> {
  total: number;
  page: number;
  pageSize: number;
  items: T[];
}

export interface AdminDashboardData {
  totalUsers: number;
  totalPros: number;
  totalJobs: number;
  totalAppointments: number;
  totalRevenue: number;
  newUsersToday: number;
  activeJobs: number;
  pendingVerifications: number;
  pendingAppointments: number;
}

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  cityName: string;
  isActive: boolean;
  isEmailVerified: boolean;
  createdAt: string;
  hasProProfile: boolean;
}

export interface AdminUserDetail extends AdminUser {
  latitude: number;
  longitude: number;
  isPhoneVerified: boolean;
  lastSeenAt: string;
  proProfile?: {
    id: string;
    title: string;
    averageRating: number;
    totalJobs: number;
    totalReviews: number;
    isVerified: boolean;
    isAvailable: boolean;
    categories: string[];
  };
}

export interface AdminPro {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  title: string;
  averageRating: number;
  totalJobs: number;
  totalReviews: number;
  baseRate: number;
  isAvailable: boolean;
  isVerified: boolean;
  backgroundChecked: boolean;
  city: string;
  categories: string[];
  createdAt: string;
}

export interface AdminProDetail extends AdminPro {
  bio: string;
  yearsExperience: number;
  rateType: string;
  minCharge: number;
  emergencyRate: number;
  coverageRadiusKm: number;
  area: string;
  latitude: number;
  longitude: number;
  services: { serviceName: string; minPrice: number; maxPrice: number }[];
  serviceAreas: string[];
}

export interface AdminJob {
  id: string;
  customerName: string;
  customerEmail: string;
  categoryName: string;
  title: string;
  minBudget: number;
  maxBudget: number;
  urgency: string;
  status: string;
  city: string;
  offerCount: number;
  createdAt: string;
}

export interface AdminJobDetail extends AdminJob {
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  offers: {
    id: string;
    proName: string;
    price: number;
    message: string;
    estimatedDuration: string;
    status: string;
    createdAt: string;
  }[];
}

export interface AdminAppointment {
  id: string;
  bookingRef: string;
  customerName: string;
  proName: string;
  categoryName: string;
  status: string;
  appointmentDate: string;
  appointmentTime: string;
  estimatedTotal: number;
  platformFee: number;
  createdAt: string;
}

export interface AdminAppointmentDetail extends AdminAppointment {
  customerEmail: string;
  proEmail: string;
  proTitle: string;
  description: string;
  address: string;
  payment?: {
    amount: number;
    platformFee: number;
    method: string;
    status: string;
    paidAt: string;
  };
  reviews: { rating: number; comment: string; createdAt: string }[];
}

export interface AdminReview {
  id: string;
  customerName: string;
  proName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface AdminPayment {
  id: string;
  bookingRef: string;
  customerName: string;
  proName: string;
  amount: number;
  platformFee: number;
  method: string;
  status: string;
  transactionRef: string;
  paidAt: string;
  createdAt: string;
}

export interface PaymentSummary {
  totalRevenue: number;
  totalPlatformFees: number;
  totalTransactions: number;
  byMethod: MethodBreakdown[];
  byMonth: MonthlyRevenue[];
}

export interface MethodBreakdown {
  method: string;
  count: number;
  total: number;
}

export interface MonthlyRevenue {
  year: number;
  month: number;
  revenue: number;
  transactions: number;
}

export interface AdminCategory {
  id: number;
  name: string;
  icon: string;
  isActive: boolean;
}

export interface AdminAuditLog {
  id: string;
  adminUserId: string;
  adminName: string;
  action: string;
  targetType: string;
  targetId: string;
  reason: string;
  metadataJson: string;
  createdAt: string;
}
