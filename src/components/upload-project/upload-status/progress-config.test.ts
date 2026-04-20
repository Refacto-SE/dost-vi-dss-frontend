import { describe, expect, it } from "vitest";
import {
  EVALUATION_PROGRESS_STAGES,
  ESTIMATED_EVALUATION_DURATION,
  LONG_WAIT_MESSAGE,
  LONG_WAIT_PROGRESS_FLOOR,
  LONG_WAIT_THRESHOLD_MS,
} from "./progress-config";

const lastStage =
  EVALUATION_PROGRESS_STAGES[EVALUATION_PROGRESS_STAGES.length - 1]!;

describe("upload progress configuration", () => {
  it("shows an estimated duration that looks readable to users", () => {
    expect(ESTIMATED_EVALUATION_DURATION).toMatch(/\d/);
  });

  it("keeps each stage delay later than the one before it", () => {
    for (let i = 1; i < EVALUATION_PROGRESS_STAGES.length; i++) {
      expect(EVALUATION_PROGRESS_STAGES[i]!.delayMs).toBeGreaterThan(
        EVALUATION_PROGRESS_STAGES[i - 1]!.delayMs
      );
    }
  });

  it("keeps progress moving forward across stages", () => {
    for (let i = 1; i < EVALUATION_PROGRESS_STAGES.length; i++) {
      expect(EVALUATION_PROGRESS_STAGES[i]!.progress).toBeGreaterThanOrEqual(
        EVALUATION_PROGRESS_STAGES[i - 1]!.progress
      );
    }
  });

  it("waits until after the last normal stage before showing the long-wait message", () => {
    expect(LONG_WAIT_THRESHOLD_MS).toBeGreaterThan(lastStage.delayMs);
  });

  it("keeps progress near the end when the process is taking a long time", () => {
    expect(LONG_WAIT_PROGRESS_FLOOR).toBeGreaterThanOrEqual(95);
    expect(LONG_WAIT_MESSAGE.length).toBeGreaterThan(10);
  });
});
