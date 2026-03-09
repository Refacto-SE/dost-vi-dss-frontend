import { describe, expect, it } from "vitest";
import { ProjectMinimal } from "@/types/evaluation";
import {
  getFallbackProjectId,
  getHydrationRecoverySelection,
  getReconciledProjectId,
  getSelectionReconcileAction,
  SELECTION_RECONCILE_GRACE_MS,
} from "../projectSelectionReconcile";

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

  it("returns selected id when present, even if not in latest minimal list", () => {
    expect(
      getReconciledProjectId({
        selectedProjectId: "p1",
        hasProjects: true,
        fallbackProjectId: "p2",
      })
    ).toBe("p1");

    expect(
      getReconciledProjectId({
        selectedProjectId: "missing",
        hasProjects: true,
        fallbackProjectId: "p2",
      })
    ).toBe("missing");
  });

  it("returns explicit selection even when minimal list is empty", () => {
    expect(
      getReconciledProjectId({
        selectedProjectId: "any",
        hasProjects: false,
        fallbackProjectId: null,
      })
    ).toBe("any");
  });

  it("does nothing while projects are loading", () => {
    expect(
      getSelectionReconcileAction({
        isLoadingProjects: true,
        hasProjects: true,
        selectedProjectId: "p1",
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
        fallbackProjectId: "fallback",
        lastSelectedAt: 0,
        now: SELECTION_RECONCILE_GRACE_MS + 1,
      })
    ).toBe("fallback");
  });

  it("auto-selects fallback even within grace period", () => {
    expect(
      getSelectionReconcileAction({
        isLoadingProjects: false,
        hasProjects: true,
        selectedProjectId: null,
        fallbackProjectId: "fallback",
        lastSelectedAt: 1000,
        now: 1000 + SELECTION_RECONCILE_GRACE_MS - 1,
      })
    ).toBe("fallback");
  });

  it("does not overwrite an explicit selection that is outside minimal list", () => {
    expect(
      getSelectionReconcileAction({
        isLoadingProjects: false,
        hasProjects: true,
        selectedProjectId: "old-project",
        fallbackProjectId: "latest-project",
        lastSelectedAt: 0,
        now: SELECTION_RECONCILE_GRACE_MS + 1,
      })
    ).toBeUndefined();
  });

  it("recovers to fallback when stale selected project returns 404", () => {
    expect(
      getHydrationRecoverySelection({
        shouldHydrateSelectedProject: true,
        hydrationErrorStatus: 404,
        fallbackProjectId: "latest-project",
      })
    ).toBe("latest-project");
  });

  it("clears selection when stale selected project returns 404 and no fallback exists", () => {
    expect(
      getHydrationRecoverySelection({
        shouldHydrateSelectedProject: true,
        hydrationErrorStatus: 404,
        fallbackProjectId: null,
      })
    ).toBeNull();
  });

  it("does not recover for non-404 hydration errors", () => {
    expect(
      getHydrationRecoverySelection({
        shouldHydrateSelectedProject: true,
        hydrationErrorStatus: 500,
        fallbackProjectId: "latest-project",
      })
    ).toBeUndefined();
  });
});
