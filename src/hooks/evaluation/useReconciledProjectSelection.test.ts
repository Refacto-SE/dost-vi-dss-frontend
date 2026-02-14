import { describe, expect, it } from "vitest";
import { ProjectMinimal } from "../../types/evaluation";
import {
  getFallbackProjectId,
  getReconciledProjectId,
  getSelectionReconcileAction,
  SELECTION_RECONCILE_GRACE_MS,
} from "./projectSelectionReconcile";

function makeProject(
  id: string,
  createdAt: string,
  evaluatedAt?: string
): ProjectMinimal {
  return {
    id,
    project_title: `Project ${id}`,
    proponent_name: "Proponent",
    created_at: createdAt,
    evaluated_at: evaluatedAt,
  };
}

describe("useReconciledProjectSelection helpers", () => {
  it("picks latest fallback project by evaluated_at then created_at", () => {
    const projects = [
      makeProject("old", "2026-01-01T00:00:00.000Z"),
      makeProject(
        "latest-evaluated",
        "2026-01-02T00:00:00.000Z",
        "2026-01-05T00:00:00.000Z"
      ),
      makeProject("mid", "2026-01-03T00:00:00.000Z"),
    ];

    expect(getFallbackProjectId(projects)).toBe("latest-evaluated");
  });

  it("returns null fallback when no projects exist", () => {
    expect(getFallbackProjectId([])).toBeNull();
  });

  it("returns valid selected id and falls back when selected id is invalid", () => {
    expect(
      getReconciledProjectId({
        selectedProjectId: "p1",
        isSelectedProjectValid: true,
        hasProjects: true,
        fallbackProjectId: "p2",
      })
    ).toBe("p1");

    expect(
      getReconciledProjectId({
        selectedProjectId: "missing",
        isSelectedProjectValid: false,
        hasProjects: true,
        fallbackProjectId: "p2",
      })
    ).toBe("p2");
  });

  it("returns null reconciled id when no projects exist", () => {
    expect(
      getReconciledProjectId({
        selectedProjectId: "any",
        isSelectedProjectValid: false,
        hasProjects: false,
        fallbackProjectId: null,
      })
    ).toBeNull();
  });

  it("does nothing while projects are loading", () => {
    expect(
      getSelectionReconcileAction({
        isLoadingProjects: true,
        hasProjects: true,
        selectedProjectId: "p1",
        isSelectedProjectValid: true,
        fallbackProjectId: "p2",
        lastSelectedAt: 0,
        now: Date.now(),
      })
    ).toBeUndefined();
  });

  it("clears stale selected id when no projects and outside grace period", () => {
    expect(
      getSelectionReconcileAction({
        isLoadingProjects: false,
        hasProjects: false,
        selectedProjectId: "stale",
        isSelectedProjectValid: false,
        fallbackProjectId: null,
        lastSelectedAt: 0,
        now: SELECTION_RECONCILE_GRACE_MS + 1,
      })
    ).toBeNull();
  });

  it("auto-selects fallback when no selection and outside grace period", () => {
    expect(
      getSelectionReconcileAction({
        isLoadingProjects: false,
        hasProjects: true,
        selectedProjectId: null,
        isSelectedProjectValid: false,
        fallbackProjectId: "fallback",
        lastSelectedAt: 0,
        now: SELECTION_RECONCILE_GRACE_MS + 1,
      })
    ).toBe("fallback");
  });

  it("does not auto-select fallback within grace period", () => {
    expect(
      getSelectionReconcileAction({
        isLoadingProjects: false,
        hasProjects: true,
        selectedProjectId: null,
        isSelectedProjectValid: false,
        fallbackProjectId: "fallback",
        lastSelectedAt: 1000,
        now: 1000 + SELECTION_RECONCILE_GRACE_MS - 1,
      })
    ).toBeUndefined();
  });
});
