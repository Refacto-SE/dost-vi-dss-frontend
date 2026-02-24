import { useMutation } from "@tanstack/react-query";
import { updateRecommendation } from "@/services/evaluation.service";
import {
  UpdateRecommendationRequest,
  UpdateRecommendationResponse,
} from "@/types/evaluation";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/api";

interface UpdateRecommendationMutationInput {
  recommendationId: string;
  payload: UpdateRecommendationRequest;
}

export function useUpdateRecommendation() {
  return useMutation<
    UpdateRecommendationResponse,
    AxiosError<ApiResponse<null>>,
    UpdateRecommendationMutationInput
  >({
    mutationFn: ({ recommendationId, payload }) =>
      updateRecommendation(recommendationId, payload),
  });
}
