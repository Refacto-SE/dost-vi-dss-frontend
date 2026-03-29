"use client";
import React from "react";
import { UploadPageHeader } from "@/components/upload-project/upload-header";
import {
  UploadPageTour,
  UPLOAD_PAGE_TOUR_STORAGE_KEY,
} from "@/components/upload-project/upload-page-tour";
import { UploadDocumentsCard } from "./components/UploadDocumentsCard";
import { useUploadPageController } from "./hooks/useUploadPageController";
import { useEvaluationProgressTimeline } from "./hooks/useEvaluationProgressTimeline";
import { useUploadNavigationGuard } from "./hooks/useUploadNavigationGuard";

export function UploadPage() {
  const [showUploadTour, setShowUploadTour] = React.useState(false);

  React.useEffect(() => {
    const completed =
      localStorage.getItem(UPLOAD_PAGE_TOUR_STORAGE_KEY) === "true";
    if (!completed) setShowUploadTour(true);
  }, []);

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

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      {showUploadTour && (
        <UploadPageTour
          storageKey={UPLOAD_PAGE_TOUR_STORAGE_KEY}
          onComplete={() => setShowUploadTour(false)}
        />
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
