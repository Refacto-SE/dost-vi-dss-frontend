import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("zustand/middleware", () => ({
  persist: (initializer: unknown) => initializer,
}));

import { useProjectSelection } from "./projectSelection.store";
import type { ProjectMinimal } from "@/types/evaluation";

function makeProject(id: string, createdAt: string): ProjectMinimal {
  return {
    id,
    project_title: `Project ${id}`,
    proponent_name: "Proponent",
    created_at: createdAt,
  };
}

describe("useProjectSelection store", () => {
  beforeEach(() => {
    useProjectSelection.getState().clearSelection();
  });

  it("prepends, de-dupes, and caps recent projects", () => {
    const first = makeProject("p1", "2026-01-01T00:00:00.000Z");
    const second = makeProject("p2", "2026-01-02T00:00:00.000Z");
    const third = makeProject("p3", "2026-01-03T00:00:00.000Z");
    const fourth = makeProject("p4", "2026-01-04T00:00:00.000Z");

    useProjectSelection.getState().addRecentProject(first);
    useProjectSelection.getState().addRecentProject(second);
    useProjectSelection.getState().addRecentProject(third);
    useProjectSelection.getState().addRecentProject(second);
    useProjectSelection.getState().addRecentProject(fourth);

    expect(
      useProjectSelection.getState().recentProjects.map((project) => project.id)
    ).toEqual(["p4", "p2", "p3"]);
  });

  it("removes a recent project by id", () => {
    const first = makeProject("p1", "2026-01-01T00:00:00.000Z");
    const second = makeProject("p2", "2026-01-02T00:00:00.000Z");
    const third = makeProject("p3", "2026-01-03T00:00:00.000Z");

    useProjectSelection.getState().addRecentProject(first);
    useProjectSelection.getState().addRecentProject(second);
    useProjectSelection.getState().addRecentProject(third);

    useProjectSelection.getState().removeRecentProject("p2");

    expect(
      useProjectSelection.getState().recentProjects.map((project) => project.id)
    ).toEqual(["p3", "p1"]);
  });

  it("clears selected project and recent projects together", () => {
    useProjectSelection.getState().setSelectedProjectId("selected-project");
    useProjectSelection
      .getState()
      .addRecentProject(makeProject("p1", "2026-01-01T00:00:00.000Z"));

    useProjectSelection.getState().clearSelection();

    expect(useProjectSelection.getState().selectedProjectId).toBeNull();
    expect(useProjectSelection.getState().recentProjects).toEqual([]);
  });
});
