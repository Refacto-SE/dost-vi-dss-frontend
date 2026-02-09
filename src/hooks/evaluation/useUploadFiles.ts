import { useMutation } from "@tanstack/react-query";
import { uploadFiles } from "@/services/evaluation.service";
import { UploadFilesResponse } from "@/types/evaluation";
import { AxiosError } from "axios";
import { ApiResponse } from "@/types/api";

/**
 * Hook for uploading TNA and Project Proposal files
 * Returns mutation object with upload function and state
 */
export function useUploadFiles() {
  return useMutation<
    UploadFilesResponse,
    AxiosError<ApiResponse<null>>,
    { tna: File; projectProposal: File }
  >({
    mutationFn: ({ tna, projectProposal }) => uploadFiles(tna, projectProposal),
  });
}
