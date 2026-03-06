"use client";
import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FileText } from "lucide-react";
import { FileUploadField } from "@/components/upload-project/file-upload-field/FileUploadField";
import { UploadPageHeader } from "@/components/upload-project/upload-header";
import { UploadStatusAlerts } from "@/components/upload-project/upload-status";
import { UploadSubmitButton } from "@/components/upload-project/upload-submit-button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useUploadFiles, useEvaluateProject } from "@/hooks/evaluation";
import { useAuth } from "@/contexts/auth.context";
import { useUpload } from "@/contexts/upload.context";
import { useProjectSelection } from "@/stores";
import { useQueryClient } from "@tanstack/react-query";
import type { UploadStepInfo } from "@/components/upload-project/upload-status";

interface Files {
  tna?: File;
  proposal?: File;
}

export function UploadPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { setIsUploading, setUploadProgress } = useUpload();
  const { setSelectedProjectId } = useProjectSelection();
  const queryClient = useQueryClient();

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

  const uploadFilesMutation = useUploadFiles();
  const evaluateMutation = useEvaluateProject();

  // Block navigation during upload/evaluation
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (
        uploadStepInfo.step === "uploading" ||
        uploadStepInfo.step === "evaluating"
      ) {
        e.preventDefault();
        e.returnValue =
          "Upload/evaluation in progress. Are you sure you want to leave?";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [uploadStepInfo.step]);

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
      // Clear the previously-valid file so submit cannot proceed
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
      // Step 1: Upload files
      setIsUploading(true);
      setUploadProgress(20);
      setUploadStepInfo({
        step: "uploading",
        progress: 20,
        message: "Uploading files...",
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

      setUploadProgress(50);
      setUploadStepInfo({
        step: "uploading",
        progress: 50,
        message: "Files uploaded successfully. Starting evaluation...",
      });

      // Step 2: Trigger evaluation
      setUploadProgress(60);
      setUploadStepInfo({
        step: "evaluating",
        progress: 60,
        message: "Evaluating project... This may take 5-10 seconds.",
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
        message: "Evaluation complete! Redirecting...",
      });
      setError("");

      // Store project ID for auto-selection
      setSelectedProjectId(projectId);

      queryClient.removeQueries({
        queryKey: ["evaluation", projectId],
        exact: true,
      });
      await queryClient.invalidateQueries({
        queryKey: ["evaluation", projectId],
      });

      // Invalidate projects cache so the new project appears in dropdown
      await queryClient.invalidateQueries({ queryKey: ["projects"] });

      // Wait for the query to refetch and store to update
      await new Promise((resolve) => setTimeout(resolve, 1000));

      toast.success("Project evaluated successfully!");
      setIsUploading(false);
      setUploadProgress(0);
      router.push("/prediction");
    } catch (err) {
      let errorMessage = "An unexpected error occurred";

      if (err && typeof err === "object" && "statusCode" in err) {
        const apiError = err as { statusCode: number; message: string };

        if (apiError.statusCode >= 500) {
          errorMessage =
            "A technical error occurred. Please try again later or contact support.";
        } else {
          // For other errors (400, 401, 403, 404, etc.), show backend message
          errorMessage =
            apiError.message || "An error occurred. Please try again.";
        }
      } else if (err instanceof Error) {
        errorMessage = err.message;
      }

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

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      <UploadPageHeader />

      <div className="w-full max-w-2xl mx-auto px-4">
        <form onSubmit={handleSubmit}>
          <Card className="shadow-lg border-primary/10">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-primary">
                <FileText className="w-5 h-5" />
                Required Documents
              </CardTitle>
              <CardDescription>
                Please upload both documents to proceed with AI analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FileUploadField
                id="proposal-upload"
                label="Upload Project Proposal (PDF/DOCX)"
                file={files.proposal}
                onFileChange={(file) => handleFileUpload("proposal", file)}
                onError={(hasError, message) =>
                  handleFileError("proposal", hasError, message)
                }
                disabled={isProcessing}
              />
              <FileUploadField
                id="tna-upload"
                label="Upload TNA Report (PDF/DOCX)"
                file={files.tna}
                onFileChange={(file) => handleFileUpload("tna", file)}
                onError={(hasError, message) =>
                  handleFileError("tna", hasError, message)
                }
                disabled={isProcessing}
              />

              <UploadStatusAlerts
                uploadStepInfo={uploadStepInfo}
                error={error || fileErrorMessage}
                isProcessing={isProcessing}
                fileNames={{
                  proposal: files.proposal?.name,
                  tna: files.tna?.name,
                }}
              />

              <UploadSubmitButton
                isProcessing={isProcessing}
                uploadStep={uploadStepInfo.step}
                hasFileErrors={hasFileErrors}
              />
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}

export default UploadPage;
