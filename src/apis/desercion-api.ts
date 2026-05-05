import { apiClient } from "./client";
import type {
  DashboardMetricsResponse,
  PaginatedResponse,
  ReferralResponse,
  ReferralsQuery,
  ReportsQuery,
  StudentResponse,
  StudentRiskResponse,
  StudentsQuery,
  TeacherReportResponse,
  RiskQuery,
} from "./interfaces/desercion-api";

const buildParams = <T extends object>(params?: T) =>
  Object.fromEntries(
    Object.entries(params ?? {}).filter(([, value]) => value !== undefined && value !== "")
  );

export async function fetchDashboardMetrics() {
  const response = await apiClient.get<DashboardMetricsResponse>("/risk/dashboard");
  return response.data;
}

export async function fetchStudents(params?: StudentsQuery) {
  const response = await apiClient.get<PaginatedResponse<StudentResponse>>("/students", {
    params: buildParams(params),
  });

  return response.data;
}

export async function fetchRiskStudents(params?: RiskQuery) {
  const response = await apiClient.get<PaginatedResponse<StudentRiskResponse>>("/risk", {
    params: buildParams(params),
  });

  return response.data;
}

export async function fetchReferrals(params?: ReferralsQuery) {
  const response = await apiClient.get<PaginatedResponse<ReferralResponse>>("/referrals", {
    params: buildParams(params),
  });

  return response.data;
}

export async function fetchReferralDetail(id: string) {
  const response = await apiClient.get<ReferralResponse>(`/referrals/${id}`);
  return response.data;
}

export async function fetchTeacherReports(params?: ReportsQuery) {
  const response = await apiClient.get<PaginatedResponse<TeacherReportResponse>>("/teacher-reports", {
    params: buildParams(params),
  });

  return response.data;
}