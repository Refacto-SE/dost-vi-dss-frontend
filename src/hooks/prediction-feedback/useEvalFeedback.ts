// import { useQuery } from "@tanstack/react-query";
// import { fetchEvaluation} from "@/services/prediction_feedback.service";
// import { ContributingFactor } from "@/types/prediction";

// PATCH
// export function usePatchFeedbackResults() {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: patchEvalFeedback,
//     onSuccess: () => {
//       queryClient.invalidateQueries({ queryKey: ["settingsProfile"] });
//       queryClient.invalidateQueries({ queryKey: userKeys.lists() });
//     },
//   });
// }
