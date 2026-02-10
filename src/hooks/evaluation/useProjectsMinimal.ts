import { useQuery } from "@tanstack/react-query";
import { fetchProjectsMinimal } from "@/services/evaluation.service";
import { ProjectsListResponse } from "@/types/evaluation";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/api";

/**
 * Hook for fetching minimal projects list (for dropdown)
 * Data is cached for 5 minutes and refetches on window focus
 */
export function useProjectsMinimal() {
  return useQuery<ProjectsListResponse, AxiosError<ApiResponse<null>>>({
    queryKey: ["projects", "minimal"],
    queryFn: fetchProjectsMinimal,
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: true,
  });
}
