import { useMutation } from "@tanstack/react-query";
import { replaceRecommendationActionItems } from "@/services/evaluation.service";
import {
  ReplaceRecommendationActionItemsRequest,
  ReplaceRecommendationActionItemsResponse,
} from "@/types/evaluation";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/api";

interface ReplaceRecommendationActionItemsMutationInput {
  recommendationId: string;
  payload: ReplaceRecommendationActionItemsRequest;
}

export function useReplaceRecommendationActionItems() {
  return useMutation<
    ReplaceRecommendationActionItemsResponse,
    AxiosError<ApiResponse<null>>,
    ReplaceRecommendationActionItemsMutationInput
  >({
    mutationFn: ({ recommendationId, payload }) =>
      replaceRecommendationActionItems(recommendationId, payload),
  });
}
