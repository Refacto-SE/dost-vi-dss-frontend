import { useEffect } from "react";
import type { UploadStep } from "@/components/upload-project/upload-status";

export function useUploadNavigationGuard(uploadStep: UploadStep) {
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (uploadStep === "uploading" || uploadStep === "evaluating") {
        e.preventDefault();
        e.returnValue =
          "Upload/evaluation in progress. Are you sure you want to leave?";
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [uploadStep]);
}
