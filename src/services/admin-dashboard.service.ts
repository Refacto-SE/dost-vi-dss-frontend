import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import { AdminDashboardData } from "@/types/admin-dashboard";

export async function fetchAdminDashboard(): Promise<AdminDashboardData> {
  const response = await api.get<{ data: AdminDashboardData }>(
    API_ROUTES.ANALYTICS.ADMIN_DASHBOARD
  );
  return response.data.data;
}
