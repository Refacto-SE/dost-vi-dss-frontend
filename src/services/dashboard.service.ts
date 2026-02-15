// import { api } from "@/lib/api";
// import { API_ROUTES } from "@/lib/api/routes";
import { DashboardData } from "@/types/dashboard";
import { mockDashboardData } from "@/data/mockDataDashboard";

export async function fetchProjects(): Promise<DashboardData> {
  // const response = await api.get(API_ROUTES.PROJECT.LIST);
  // return response.data.data;

  // routes to mock data for now
  return Promise.resolve(mockDashboardData);
}
