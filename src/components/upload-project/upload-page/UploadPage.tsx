"use client";
import { UploadPageHeader } from "@/components/upload-project/upload-header";
import { UploadPageTour } from "@/components/upload-project/upload-page-tour";
import { UploadDocumentsCard } from "./components/UploadDocumentsCard";
import { useUploadPageController } from "./hooks/useUploadPageController";
import { useEvaluationProgressTimeline } from "./hooks/useEvaluationProgressTimeline";
import { useUploadNavigationGuard } from "./hooks/useUploadNavigationGuard";
import { useOnboardingTour } from "@/hooks/useOnboardingTour";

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

  useUploadNavigationGuard(uploadStepInfo.step);

  const hasFileErrors = Object.values(fileErrors).some(Boolean);
  const fileErrorMessage =
    Object.values(fileErrors).find((msg) => msg != null) ?? "";

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      {showUploadTour && (
        <UploadPageTour onComplete={() => markPageTourDone("upload")} />
      )}
      <UploadPageHeader />

      <div className="w-full max-w-2xl mx-auto px-4">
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
    </div>
  );
}

export default UploadPage;
