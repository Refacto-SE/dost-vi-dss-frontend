import { useQuery } from "@tanstack/react-query";
import { fetchAdminDashboard } from "@/services/admin-dashboard.service";

export function useAdminDashboard() {
  return useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: fetchAdminDashboard,
    staleTime: 30 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}
