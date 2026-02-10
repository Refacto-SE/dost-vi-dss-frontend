import { useQuery } from "@tanstack/react-query";
import { fetchEvaluationDetails } from "@/services/evaluation.service";
import { EvaluationDetailsResponse } from "@/types/evaluation";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/api";

/**
 * Hook for fetching complete evaluation details for a project
 * Data is cached and shared between Prediction and Recommendations pages
 * @param projectId - Project ID to fetch evaluation for
 * @param enabled - Whether the query should run (default: true if projectId exists)
 */
export function useEvaluationDetails(projectId: string | null, enabled = true) {
  return useQuery<EvaluationDetailsResponse, AxiosError<ApiResponse<null>>>({
    queryKey: ["evaluation", projectId],
    queryFn: () => fetchEvaluationDetails(projectId!),
    enabled: !!projectId && enabled,
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
  });
}
