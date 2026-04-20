/** @vitest-environment jsdom */
import { act, renderHook } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { UploadStepInfo } from "@/components/upload-project/upload-status";
import {
  EVALUATION_PROGRESS_STAGES,
  LONG_WAIT_MESSAGE,
  LONG_WAIT_PROGRESS_FLOOR,
  LONG_WAIT_THRESHOLD_MS,
} from "@/components/upload-project/upload-status/progress-config";
import { useEvaluationProgressTimeline } from "./useEvaluationProgressTimeline";

const firstStage = EVALUATION_PROGRESS_STAGES[0]!;

function stepInfo(step: UploadStepInfo["step"]): UploadStepInfo {
  return { step, progress: 0, message: "" };
}

function useTimeline(initialStep: UploadStepInfo["step"]) {
  const [uploadStepInfo, setUploadStepInfo] = useState<UploadStepInfo>(() =>
    stepInfo(initialStep)
  );
  const [uploadProgress, setUploadProgress] = useState(0);
  useEvaluationProgressTimeline({
    uploadStep: uploadStepInfo.step,
    setUploadStepInfo,
    setUploadProgress,
  });
  return { uploadStepInfo, uploadProgress, setUploadStepInfo };
}

describe("useEvaluationProgressTimeline", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("does not run progress timers when step is not evaluating", () => {
    const setUploadStepInfo = vi.fn();
    const setUploadProgress = vi.fn();

    renderHook(() =>
      useEvaluationProgressTimeline({
        uploadStep: "idle",
        setUploadStepInfo,
        setUploadProgress,
      })
    );

    act(() => vi.advanceTimersByTime(200_000));

    expect(setUploadStepInfo).not.toHaveBeenCalled();
    expect(setUploadProgress).not.toHaveBeenCalled();
  });

  it("after the long-wait delay, sets the long-wait message while still evaluating", () => {
    const { result } = renderHook(() => useTimeline("evaluating"));

    act(() => vi.advanceTimersByTime(LONG_WAIT_THRESHOLD_MS));

    expect(result.current.uploadStepInfo.message).toBe(LONG_WAIT_MESSAGE);
    expect(result.current.uploadStepInfo.progress).toBeGreaterThanOrEqual(
      LONG_WAIT_PROGRESS_FLOOR
    );
  });

  it("after the first stage delay, updates step info and upload progress from config", () => {
    const { result } = renderHook(() => useTimeline("evaluating"));

    act(() => vi.advanceTimersByTime(firstStage.delayMs));

    expect(result.current.uploadStepInfo).toEqual({
      step: "evaluating",
      progress: firstStage.progress,
      message: firstStage.message,
    });
    expect(result.current.uploadProgress).toBe(firstStage.progress);
  });

  it("when step leaves evaluating, pending timers do not fire (no stale updates)", () => {
    const { result } = renderHook(() => useTimeline("evaluating"));

    act(() => result.current.setUploadStepInfo(stepInfo("idle")));

    act(() => vi.advanceTimersByTime(firstStage.delayMs));

    expect(result.current.uploadStepInfo.step).toBe("idle");
    expect(result.current.uploadProgress).toBe(0);
  });
});
