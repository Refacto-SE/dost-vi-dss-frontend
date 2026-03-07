import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useUploadFiles, useEvaluateProject } from "@/hooks/evaluation";
import { useAuth } from "@/contexts/auth.context";
import { useUpload } from "@/contexts/upload.context";
import { useProjectSelection } from "@/stores";
import type { UploadStepInfo } from "@/components/upload-project/upload-status";

interface Files {
  tna?: File;
  proposal?: File;
}

function getErrorMessage(err: unknown) {
  if (err && typeof err === "object" && "code" in err) {
    const code = String((err as { code?: unknown }).code ?? "");
    if (code === "ECONNABORTED") {
      return "We could not finish analyzing this file within the expected time. Please try again, or upload a cleaner/exported PDF or DOCX version.";
    }
  }

  if (err && typeof err === "object" && "statusCode" in err) {
    const apiError = err as { statusCode: number; message: string };

    if (apiError.statusCode === 413) {
      return "One of the files is too large for processing. Please reduce file size and upload again.";
    }

    if (apiError.statusCode === 422) {
      return "We could not process one of the files. Please ensure both documents are readable and in valid PDF or DOCX format.";
    }

    if (apiError.statusCode >= 500) {
      return "A technical error occurred. Please try again later or contact support.";
    }

    return apiError.message || "An error occurred. Please try again.";
  }

  if (err instanceof Error) {
    if (/timeout|timed out|exceeded/i.test(err.message)) {
      return "The analysis took too long to complete. Please try again, or re-export your document and upload a cleaner file.";
    }

    if (/network\s*error/i.test(err.message)) {
      return "We could not reach the server. Please check your connection and try again.";
    }

    return err.message;
  }

  return "An unexpected error occurred";
}

export function useUploadPageController() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { user } = useAuth();
  const { setIsUploading, setUploadProgress } = useUpload();
  const { setSelectedProjectId } = useProjectSelection();

  const uploadFilesMutation = useUploadFiles();
  const evaluateMutation = useEvaluateProject();

  const [files, setFiles] = useState<Files>({});
  const [error, setError] = useState("");
  const [fileErrors, setFileErrors] = useState<
    Record<keyof Files, string | null>
  >({} as Record<keyof Files, string | null>);
  const [uploadStepInfo, setUploadStepInfo] = useState<UploadStepInfo>({
    step: "idle",
    progress: 0,
    message: "",
  });

  const handleFileUpload = (fileKey: keyof Files, file: File) => {
    setFiles((prev) => ({ ...prev, [fileKey]: file }));
    setError("");
  };

  const handleFileError = (
    fileKey: keyof Files,
    hasError: boolean,
    message: string
  ) => {
    setFileErrors((prev) => ({
      ...prev,
      [fileKey]: hasError ? message : null,
    }));

    if (hasError) {
      // Remove previously accepted file if validation now fails.
      setFiles((prev) => ({ ...prev, [fileKey]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!files.proposal || !files.tna) {
      setError("Please upload both required documents");
      return;
    }

    if (!user?.id) {
      setError("User authentication required. Please log in again.");
      return;
    }

    try {
      setIsUploading(true);
      setUploadProgress(15);
      setUploadStepInfo({
        step: "uploading",
        progress: 15,
        message: "Preparing secure upload...",
      });

      const uploadResponse = await uploadFilesMutation.mutateAsync({
        tna: files.tna,
        projectProposal: files.proposal,
      });

      if (!uploadResponse.success || !uploadResponse.data) {
        throw new Error(uploadResponse.message || "File upload failed");
      }

      const uploadedFiles = uploadResponse.data;

      const tnaFile = uploadedFiles.find((f) => f.document_type === "TNA");
      const proposalFile = uploadedFiles.find(
        (f) => f.document_type === "PROJECT_PROPOSAL"
      );

      if (!tnaFile || !proposalFile) {
        throw new Error(
          "Upload response did not include both required files. Please try again."
        );
      }

      setUploadProgress(58);
      setUploadStepInfo({
        step: "uploading",
        progress: 58,
        message: "Files uploaded. Initializing AI evaluation...",
      });

      setUploadProgress(60);
      setUploadStepInfo({
        step: "evaluating",
        progress: 60,
        message: "Analyzing uploaded documents...",
      });

      const evaluateResponse = await evaluateMutation.mutateAsync({
        evaluator_id: user.id,
        tna_file_token: tnaFile.file_token,
        proposal_file_token: proposalFile.file_token,
      });

      if (!evaluateResponse.success || !evaluateResponse.data) {
        throw new Error(
          evaluateResponse.message || "Evaluation failed. Please try again."
        );
      }

      const { projectId } = evaluateResponse.data;

      setUploadProgress(100);
      setUploadStepInfo({
        step: "success",
        progress: 100,
        message: "Your project insights are ready. Opening your results...",
      });

      setError("");
      setSelectedProjectId(projectId);

      queryClient.removeQueries({
        queryKey: ["evaluation", projectId],
        exact: true,
      });

      await queryClient.invalidateQueries({
        queryKey: ["evaluation", projectId],
      });
      await queryClient.invalidateQueries({ queryKey: ["projects"] });

      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success("Project evaluated successfully!");
      setIsUploading(false);
      setUploadProgress(0);
      router.push("/prediction");
    } catch (err) {
      const errorMessage = getErrorMessage(err);

      setIsUploading(false);
      setUploadProgress(0);
      setUploadStepInfo({
        step: "error",
        progress: 0,
        message: "",
      });

      setError(errorMessage);
      toast.error(errorMessage);

      console.error("Upload/Evaluation error:", err);
    }
  };

  const isProcessing =
    uploadStepInfo.step === "uploading" || uploadStepInfo.step === "evaluating";

  const hasFileErrors = Object.values(fileErrors).some(Boolean);
  const fileErrorMessage =
    Object.values(fileErrors).find((msg) => msg != null) ?? "";

  return {
    files,
    error,
    uploadStepInfo,
    isProcessing,
    hasFileErrors,
    fileErrorMessage,
    setUploadStepInfo,
    setUploadProgress,
    handleFileUpload,
    handleFileError,
    handleSubmit,
  };
}
