/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectListItemComponent } from "./ProjectListItem";

const setSelectedProjectIdMock = vi.fn();
const toastErrorMock = vi.fn();
const useDeleteProjectMock = vi.fn();
const projectInfoGridMock = vi.fn();
const projectActionMenuMock = vi.fn();
const exportProjectPdfMock = vi.fn();

vi.mock("lucide-react", () => ({
  Eye: () => <span data-testid="eye-icon" />,
}));

vi.mock("sonner", () => ({
  toast: {
    error: (...args: unknown[]) => toastErrorMock(...args),
  },
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({
    children,
    onClick,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
  }) => <button onClick={onClick}>{children}</button>,
}));

vi.mock("@/components/project-database/project-status/StatusBadges", () => ({
  StatusBadge: () => <span data-testid="status-badge">Status</span>,
}));

vi.mock("@/stores", () => ({
  useProjectSelection: () => ({
    setSelectedProjectId: setSelectedProjectIdMock,
  }),
}));

vi.mock("@/components/ui/confirmation-dialog", () => ({
  ConfirmationDialog: (props: Record<string, unknown>) =>
    props.open ? (
      <div>
        <div data-testid="delete-dialog">{String(props.title)}</div>
        <button onClick={() => (props.onConfirm as () => void)()}>
          Confirm delete
        </button>
      </div>
    ) : null,
}));

vi.mock("@/hooks/project-database", () => ({
  useDeleteProject: () => useDeleteProjectMock(),
}));

vi.mock("@/components/project-database/project-list-item/project-grid", () => ({
  ProjectInfoGrid: (props: Record<string, unknown>) => {
    projectInfoGridMock(props);
    return (
      <button
        onClick={() =>
          (props.onStatusChange as (status: string) => void)("GRADUATED")
        }
      >
        Change status
      </button>
    );
  },
}));

vi.mock(
  "@/components/project-database/project-list-item/project-action-menu",
  () => ({
    ProjectActionMenu: (props: Record<string, unknown>) => {
      projectActionMenuMock(props);
      return (
        <div>
          <button onClick={() => (props.onExport as () => void)()}>
            Export project
          </button>
          <button onClick={() => (props.onDelete as () => void)()}>
            Delete project
          </button>
        </div>
      );
    },
  })
);

vi.mock("@/hooks/export", () => ({
  useIndividualProjectExport: () => ({
    exportProjectPdf: exportProjectPdfMock,
    isExporting: false,
  }),
}));

describe("ProjectListItemComponent", () => {
  const mutateAsyncMock = vi.fn();
  const project = {
    id: "project/1",
    project_title: "Solar Dryer",
    proponent_name: "Ada Lovelace",
    sector: "Energy",
    budget: 100000,
    last_updated: "2026-04-13T00:00:00.000Z",
    status: "INPROGRESS" as const,
    overall_success_rate: 82,
  };

  beforeEach(() => {
    vi.clearAllMocks();
    useDeleteProjectMock.mockReturnValue({
      mutateAsync: mutateAsyncMock,
      isPending: false,
    });
  });

  it("opens the project details page", () => {
    const onNavigate = vi.fn();

    render(
      <ProjectListItemComponent
        project={project}
        onClassificationSelect={vi.fn()}
        onNavigate={onNavigate}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /view details/i }));

    expect(setSelectedProjectIdMock).toHaveBeenCalledWith("project/1");
    expect(onNavigate).toHaveBeenCalledWith(
      "/prediction?projectId=project%2F1"
    );
  });

  it("passes project info to the grid and classification callback", () => {
    const onClassificationSelect = vi.fn();

    render(
      <ProjectListItemComponent
        project={{
          ...project,
          status: undefined,
          overall_success_rate: undefined,
        }}
        onClassificationSelect={onClassificationSelect}
        onNavigate={vi.fn()}
        isTourRowAnchor
      />
    );

    expect(projectInfoGridMock).toHaveBeenCalledWith(
      expect.objectContaining({
        successRate: 0,
        status: "INPROGRESS",
        isStatusDisabled: false,
        dataTourAnchor: true,
      })
    );

    fireEvent.click(screen.getByRole("button", { name: "Change status" }));
    expect(onClassificationSelect).toHaveBeenCalledWith(
      "project/1",
      "Solar Dryer",
      "GRADUATED"
    );
  });

  it("exports the single project and opens the delete dialog", () => {
    render(
      <ProjectListItemComponent
        project={project}
        onClassificationSelect={vi.fn()}
        onNavigate={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Export project" }));
    expect(exportProjectPdfMock).toHaveBeenCalledWith("project/1");

    fireEvent.click(screen.getByRole("button", { name: "Delete project" }));
    expect(screen.getByTestId("delete-dialog")).toBeInTheDocument();
  });

  it("deletes the project after confirmation", async () => {
    render(
      <ProjectListItemComponent
        project={project}
        onClassificationSelect={vi.fn()}
        onNavigate={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Delete project" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm delete" }));

    await waitFor(() => {
      expect(mutateAsyncMock).toHaveBeenCalledWith("project/1");
    });
  });

  it("shows a toast when deleting fails", async () => {
    mutateAsyncMock.mockRejectedValueOnce(new Error("failed"));

    render(
      <ProjectListItemComponent
        project={project}
        onClassificationSelect={vi.fn()}
        onNavigate={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Delete project" }));
    fireEvent.click(screen.getByRole("button", { name: "Confirm delete" }));

    await waitFor(() => {
      expect(toastErrorMock).toHaveBeenCalledWith(
        "Failed to delete project. Please try again."
      );
    });
  });
});
