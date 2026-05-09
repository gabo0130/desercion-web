export type UserRole = "DIRECTOR" | "BIENESTAR";

export type RiskLevel = "LOW" | "MEDIUM" | "HIGH";

export type ReferralStatus = "PENDING" | "IN_PROCESS" | "NO_SHOW" | "CLOSED";

export type ReportSeverity = "LOW" | "MEDIUM" | "HIGH";

export type ReportStatus = "REPORTED" | "REVIEWED" | "RESOLVED";

export type RiskTrend = "IMPROVING" | "STABLE" | "WORSENING";

export interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon: string;
  description: string;
  is_active: boolean;
  permissions?: string[];
  children?: MenuItem[];
}

export interface UserWithMenu {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  is_active?: boolean;
  menu: MenuItem[];
}

export interface LoginSuccessResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: UserWithMenu;
}

export interface StudentResponse {
  id: string;
  student_id_internal: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string | null;
  program: string;
  cohort: string;
  enrollment_status: "ACTIVE" | "INACTIVE" | "GRADUATED" | "WITHDRAWN";
  risk_level: RiskLevel;
  risk_score: number;
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface StudentRiskResponse extends StudentResponse {
  last_risk_calculated?: string;
  risk_trend?: RiskTrend;
}

export interface ReferralResponse {
  id: string;
  student_id: string;
  referred_by: string;
  referral_date: string;
  reason: string;
  status: ReferralStatus;
  status_updated_at?: string;
  status_updated_by?: string;
  closed_at?: string | null;
  closing_reason?: string | null;
  created_at: string;
  updated_at: string;
}

export interface TeacherReportResponse {
  id: string;
  student_id: string;
  teacher_id: string;
  course_code: string;
  course_name: string;
  report_date: string;
  reason: string;
  severity: ReportSeverity;
  status: ReportStatus;
  created_at: string;
}

export interface RiskDistributionSummary {
  low: number;
  medium: number;
  high: number;
}

export interface DashboardMetricsResponse {
  total_students: number;
  total_active: number;
  risk_distribution: RiskDistributionSummary;
  referrals_pending: number;
  referrals_in_process: number;
  no_show_count: number;
  closed_cases: number;
  programs: Array<{
    name: string;
    total_students: number;
    high_risk_count: number;
  }>;
}

export interface PaginationResponse {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
  has_next: boolean;
  has_prev: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationResponse;
}

export interface DashboardListQuery {
  page?: number;
  limit?: number;
  search?: string;
}

export interface StudentsQuery extends DashboardListQuery {
  status?: StudentResponse["enrollment_status"];
  risk_level?: RiskLevel;
  cohort?: string;
}

export interface RiskQuery extends DashboardListQuery {
  level?: RiskLevel;
  cohort?: string;
}

export interface ReferralsQuery extends DashboardListQuery {
  status?: ReferralStatus;
}

export interface ReportsQuery extends DashboardListQuery {
  status?: ReportStatus;
  student_id?: string;
}