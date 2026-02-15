import { useMutation } from "@tanstack/react-query";
import { evaluateProject } from "@/services/evaluation.service";
import { EvaluateRequest, EvaluateResponse } from "@/types/evaluation";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/api";

/**
 * Hook for triggering project evaluation
 * Returns mutation object with evaluate function and state
 */
export function useEvaluateProject() {
  return useMutation<
    EvaluateResponse,
    AxiosError<ApiResponse<null>>,
    EvaluateRequest
  >({
    mutationFn: (request) => evaluateProject(request),
  });
}
