"use client";
import { useCallback } from "react";
import { UploadPageHeader } from "@/components/upload-project/upload-header";
import { UploadPageTour } from "@/components/upload-project/upload-page-tour";
import { UploadDocumentsCard } from "./components/UploadDocumentsCard";
import { useUploadPageController } from "./hooks/useUploadPageController";
import { useEvaluationProgressTimeline } from "./hooks/useEvaluationProgressTimeline";
import { useUploadNavigationGuard } from "./hooks/useUploadNavigationGuard";
import { useOnboardingTour } from "@/hooks/useOnboardingTour";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { useUpload } from "@/contexts/upload.context";

export function UploadPage() {
  const { shouldShowTour, markPageTourDone } = useOnboardingTour();
  const showUploadTour = shouldShowTour("upload");

  const {
    files,
    error,
    isTimeoutError,
    uploadStepInfo,
    isProcessing,
    hasFileErrors,
    fileErrorMessage,
    setUploadStepInfo,
    setUploadProgress,
    handleFileUpload,
    handleFileError,
    handleSubmit,
  } = useUploadPageController();

  useEvaluationProgressTimeline({
    uploadStep: uploadStepInfo.step,
    setUploadStepInfo,
    setUploadProgress,
  });

  const { setIsUploading } = useUpload();

  const handleBeforeLeave = useCallback(() => {
    // The backend call is still running, but we release the UI lock
    // immediately so the sidebar/logout are usable on the next page.
    setIsUploading(false);
    setUploadProgress(0);
  }, [setIsUploading, setUploadProgress]);

  const { showGuardDialog, onConfirmLeave, onCancelLeave } =
    useUploadNavigationGuard(uploadStepInfo.step, handleBeforeLeave);

  return (
    <div className="mx-auto max-w-5xl space-y-3">
      {showUploadTour && (
        <UploadPageTour onComplete={() => markPageTourDone("upload")} />
      )}
      <UploadPageHeader />

      <div className="mx-auto w-full max-w-2xl px-4 pb-0">
        <form onSubmit={handleSubmit}>
          <UploadDocumentsCard
            files={files}
            uploadStepInfo={uploadStepInfo}
            isProcessing={isProcessing}
            hasFileErrors={hasFileErrors}
            error={error || fileErrorMessage}
            isTimeoutError={isTimeoutError}
            onFileUpload={handleFileUpload}
            onFileError={handleFileError}
          />
        </form>
      </div>

      <ConfirmationDialog
        open={showGuardDialog}
        onOpenChange={(open) => {
          if (!open) onCancelLeave();
        }}
        title="Leave while evaluation is in progress?"
        description="Evaluation is in progress. Leaving now will interrupt the current process and reset this evaluation. Are you sure you want to go back?"
        onConfirm={onConfirmLeave}
      />
    </div>
  );
}

export default UploadPage;
