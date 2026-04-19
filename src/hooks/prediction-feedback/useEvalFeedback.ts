"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { submitEvaluationFeedback } from "@/services/evaluation.service";
import type { EvaluationFeedbackRequest } from "@/types/evaluation";

export function useSubmitEvaluationFeedback(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: EvaluationFeedbackRequest) =>
      submitEvaluationFeedback(projectId, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["evaluation", projectId],
      });
    },
  });
}
