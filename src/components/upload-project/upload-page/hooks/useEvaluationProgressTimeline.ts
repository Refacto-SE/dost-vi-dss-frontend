import { useEffect, useRef } from "react";
import type { Dispatch, SetStateAction } from "react";
import type {
  UploadStepInfo,
  UploadStep,
} from "@/components/upload-project/upload-status";
import {
  EVALUATION_PROGRESS_STAGES,
  LONG_WAIT_MESSAGE,
  LONG_WAIT_PROGRESS_FLOOR,
  LONG_WAIT_THRESHOLD_MS,
} from "@/components/upload-project/upload-status/progress-config";

interface UseEvaluationProgressTimelineOptions {
  uploadStep: UploadStep;
  setUploadStepInfo: Dispatch<SetStateAction<UploadStepInfo>>;
  setUploadProgress: (progress: number) => void;
}

export function useEvaluationProgressTimeline({
  uploadStep,
  setUploadStepInfo,
  setUploadProgress,
}: UseEvaluationProgressTimelineOptions) {
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    if (uploadStep !== "evaluating") return;

    timersRef.current = EVALUATION_PROGRESS_STAGES.map(
      ({ delayMs, progress, message }) =>
        setTimeout(() => {
          let nextProgress: number | null = null;

          setUploadStepInfo((prev) => {
            if (prev.step !== "evaluating") return prev;
            nextProgress = progress;
            return {
              step: "evaluating",
              progress,
              message,
            };
          });

          if (nextProgress !== null) {
            setUploadProgress(nextProgress);
          }
        }, delayMs)
    );

    timersRef.current.push(
      setTimeout(() => {
        let nextProgress: number | null = null;

        setUploadStepInfo((prev) => {
          if (prev.step !== "evaluating") return prev;
          nextProgress = Math.max(prev.progress, LONG_WAIT_PROGRESS_FLOOR);
          return {
            step: "evaluating",
            progress: nextProgress,
            message: LONG_WAIT_MESSAGE,
          };
        });

        if (nextProgress !== null) {
          setUploadProgress(nextProgress);
        }
      }, LONG_WAIT_THRESHOLD_MS)
    );

    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
    };
  }, [setUploadProgress, setUploadStepInfo, uploadStep]);
}
