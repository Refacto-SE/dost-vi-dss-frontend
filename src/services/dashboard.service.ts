import { mockDashboardData } from "@/data/mockDataDashboard";
// import { api } from "@/lib/api";
// import { API_ROUTES } from "@/lib/api/routes";
import { DashboardDBFormat } from "@/types/dashboard";

// export async function fetchProjects(): Promise<DashboardDBFormat[]> {
//   const response = await api.get(API_ROUTES.ANALYTICS.DASHBOARD);
//   console.log(response.data.data)
//   return response.data.data;
// }

// mockData
export async function fetchProjects(): Promise<DashboardDBFormat[]> {
  return mockDashboardData;
}
