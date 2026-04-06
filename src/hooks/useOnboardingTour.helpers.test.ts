import { describe, expect, it } from "vitest";
import {
  getInitialCompletedPages,
  getOnboardingTourStorageKey,
  getRequiredTourPages,
} from "./useOnboardingTour";

describe("onboarding tour helpers", () => {
  it("scopes storage keys by user", () => {
    expect(getOnboardingTourStorageKey("user-1")).toBe(
      "completed_tour_pages:user-1"
    );
    expect(getOnboardingTourStorageKey()).toBe("completed_tour_pages");
  });

  it("returns role-specific required pages", () => {
    expect(getRequiredTourPages("ADMIN")).toContain("user-management");
    expect(getRequiredTourPages("EVALUATOR")).not.toContain("user-management");
  });

  it("falls back to empty completion state when storage is missing", () => {
    const original = globalThis.localStorage;
    // @ts-expect-error overriding for test
    globalThis.localStorage = { getItem: () => null };

    expect(getInitialCompletedPages("missing-key")).toEqual({});

    globalThis.localStorage = original;
  });
});
