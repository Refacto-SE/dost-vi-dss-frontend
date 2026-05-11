import { useCallback, useEffect, useRef, useState } from "react";
import type { UploadStep } from "@/components/upload-project/upload-status";

const INTERRUPT_WARNING =
  "Evaluation is in progress. Leaving or refreshing now will interrupt the current process and reset this evaluation.";

interface UseUploadNavigationGuardResult {
  showGuardDialog: boolean;
  onConfirmLeave: () => void;
  onCancelLeave: () => void;
}

export function useUploadNavigationGuard(
  uploadStep: UploadStep,
  onBeforeLeave?: () => void
): UseUploadNavigationGuardResult {
  const [showGuardDialog, setShowGuardDialog] = useState(false);
  const sentinelPushedRef = useRef(false);

  useEffect(() => {
    const isProcessing =
      uploadStep === "uploading" || uploadStep === "evaluating";

    if (!isProcessing) {
      // Transitioning OUT of processing — remove the sentinel if we pushed one.
      // This is the only place history.go(-1) is called, so it never fires
      // during an uploading → evaluating step transition.
      if (sentinelPushedRef.current) {
        sentinelPushedRef.current = false;
        window.history.go(-1);
      }
      return;
    }

    // Push the sentinel only ONCE when we first enter a processing state.
    // Subsequent step changes (uploading → evaluating) skip this so we never
    // call history.go in the cleanup and accidentally trigger popstate.
    if (!sentinelPushedRef.current) {
      window.history.pushState({ sentinel: true }, "");
      sentinelPushedRef.current = true;
    }

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = INTERRUPT_WARNING;
    };

    const handlePopState = () => {
      // The sentinel was just popped by the back button.
      // Re-push it immediately so the page stays in history while the
      // user decides in the dialog.
      window.history.pushState({ sentinel: true }, "");
      setShowGuardDialog(true);
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("popstate", handlePopState);

    return () => {
      // Only remove the event listeners — do NOT touch history here.
      // history.go(-1) would fire a popstate event which would re-open
      // the dialog. Sentinel cleanup is handled in the non-processing branch above.
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [uploadStep]);

  // User confirmed they want to leave: pop the sentinel we just re-pushed
  // in handlePopState, then navigate back one more step.
  const onConfirmLeave = useCallback(() => {
    setShowGuardDialog(false);
    sentinelPushedRef.current = false;
    onBeforeLeave?.();
    // go(-2): -1 removes the re-pushed sentinel, -1 more does the real back.
    window.history.go(-2);
  }, [onBeforeLeave]);

  // User cancelled: just close the dialog; the sentinel is already in place.
  const onCancelLeave = useCallback(() => {
    setShowGuardDialog(false);
  }, []);

  return { showGuardDialog, onConfirmLeave, onCancelLeave };
}
