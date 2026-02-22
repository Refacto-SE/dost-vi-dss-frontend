import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProjectSummary } from "@/services/evaluation.service";
import {
  UpdateProjectSummaryRequest,
  UpdateProjectSummaryResponse,
  EvaluationDetailsResponse,
} from "@/types/evaluation";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/api";

interface UpdateProjectSummaryMutationInput {
  projectId: string;
  payload: UpdateProjectSummaryRequest;
}

export function useUpdateProjectSummary() {
  const queryClient = useQueryClient();

  return useMutation<
    UpdateProjectSummaryResponse,
    AxiosError<ApiResponse<null>>,
    UpdateProjectSummaryMutationInput,
    { previousEvaluation: EvaluationDetailsResponse | undefined }
  >({
    mutationFn: ({ projectId, payload }) =>
      updateProjectSummary(projectId, payload),
    onMutate: async ({ projectId, payload }) => {
      // Cancel any outgoing refetches so they don't overwrite our optimistic update
      await queryClient.cancelQueries({ queryKey: ["evaluation", projectId] });

      // Snapshot the previous value
      const previousEvaluation =
        queryClient.getQueryData<EvaluationDetailsResponse>([
          "evaluation",
          projectId,
        ]);

      // Optimistically update to the new value
      if (previousEvaluation?.data) {
        queryClient.setQueryData<EvaluationDetailsResponse>(
          ["evaluation", projectId],
          {
            ...previousEvaluation,
            data: {
              ...previousEvaluation.data,
              project_title:
                payload.project_title ?? previousEvaluation.data.project_title,
              budget: payload.budget
                ? Number(payload.budget)
                : previousEvaluation.data.budget,
              sector: payload.sector ?? previousEvaluation.data.sector,
              proponent: {
                ...previousEvaluation.data.proponent,
                name:
                  payload.proponent_name ??
                  previousEvaluation.data.proponent.name,
              },
            },
          }
        );
      }

      // Return a context object with the snapshotted value
      return { previousEvaluation };
    },
    onError: (err, newInfo, context) => {
      // If the mutation fails, use the context returned from onMutate to roll back
      if (context?.previousEvaluation) {
        queryClient.setQueryData(
          ["evaluation", newInfo.projectId],
          context.previousEvaluation
        );
      }
    },
    onSettled: (_, __, variables) => {
      // Invalidate both lists and detailed evaluation query
      queryClient.invalidateQueries({
        queryKey: ["evaluation", variables.projectId],
      });
      queryClient.invalidateQueries({
        queryKey: ["projects"],
      });
    },
  });
}
