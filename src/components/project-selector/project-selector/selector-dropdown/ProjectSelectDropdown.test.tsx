/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectSelectDropdown } from "./ProjectSelectDropdown";
import type { ProjectMinimal } from "@/types/evaluation";

let selectedProjectId: string | null = null;

vi.mock("@/stores", () => ({
  useProjectSelection: () => ({
    selectedProjectId,
    setSelectedProjectId: vi.fn(),
  }),
}));

vi.mock("@/components/ui/select", () => ({
  Select: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectGroup: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectLabel: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectSeparator: () => <hr />,
  SelectTrigger: ({ children }: { children: React.ReactNode }) => (
    <button type="button">{children}</button>
  ),
  SelectValue: ({ children }: { children?: React.ReactNode }) => (
    <span>{children}</span>
  ),
  SelectContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectItem: ({
    children,
    value,
    className,
  }: {
    children: React.ReactNode;
    value: string;
    className?: string;
  }) => (
    <div
      data-testid={`select-item-${value}`}
      data-state={value === selectedProjectId ? "checked" : "unchecked"}
      className={className}
    >
      {children}
    </div>
  ),
}));

vi.mock("@/components/empty-states", () => ({
  NoProjectsInDropdown: () => <div>No projects</div>,
}));

const projects: ProjectMinimal[] = [
  {
    id: "proj-1",
    project_title: "Smart Irrigation",
    proponent_name: "AgroTech",
    created_at: "2026-04-10T00:00:00.000Z",
    overall_success_rate: 84.6,
    overall_confidence: 91.4,
    sector: "Agriculture",
  },
];

describe("ProjectSelectDropdown", () => {
  beforeEach(() => {
    selectedProjectId = null;
  });

  it("shows the selected project title and metadata without metric badges", () => {
    selectedProjectId = "proj-1";

    render(
      <ProjectSelectDropdown
        recentProjects={[]}
        latestProjects={projects}
        isLoadingProjects={false}
      />
    );

    const trigger = screen.getByRole("button", {
      name: /Smart Irrigation/i,
    });

    expect(within(trigger).getByText("Smart Irrigation")).toBeInTheDocument();
    expect(within(trigger).getByText(/AgroTech/)).toBeInTheDocument();
  });

  it("shows the project title and metadata in the dropdown item", () => {
    selectedProjectId = "proj-1";
    render(
      <ProjectSelectDropdown
        recentProjects={[]}
        latestProjects={projects}
        isLoadingProjects={false}
      />
    );

    expect(screen.getAllByText("Smart Irrigation")).toHaveLength(2);
    expect(screen.getAllByText(/AgroTech/)).toHaveLength(2);
    expect(screen.queryByText("Agriculture")).not.toBeInTheDocument();
    expect(screen.getByTestId("select-item-proj-1")).toHaveClass(
      "data-[state=checked]:bg-blue-50/70"
    );
  });

  it("shows recent and latest labels when recent projects exist", () => {
    selectedProjectId = "proj-1";

    render(
      <ProjectSelectDropdown
        recentProjects={[
          {
            ...projects[0],
            project_title: "Recently Viewed",
          },
        ]}
        latestProjects={projects}
        isLoadingProjects={false}
      />
    );

    expect(screen.getByText("Recent")).toBeInTheDocument();
    expect(screen.getByText("Latest")).toBeInTheDocument();
  });
});
