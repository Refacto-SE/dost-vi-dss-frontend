/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectActionMenu } from "./ProjectActionMenu";
const dropdownMenuMock = vi.fn();
const useProjectDatabaseTourActiveStepMock = vi.fn();

vi.mock("lucide-react", () => ({
  MoreVertical: () => <span />,
  Download: () => <span />,
  Trash2: () => <span />,
}));

vi.mock("@/components/ui/button", () => ({
  Button: ({
    children,
    onClick,
    ...props
  }: {
    children: React.ReactNode;
    onClick?: () => void;
  }) => (
    <button onClick={onClick} {...props}>
      {children}
    </button>
  ),
}));

vi.mock("@/components/ui/dropdown-menu", () => ({
  DropdownMenu: (props: Record<string, unknown>) => {
    dropdownMenuMock(props);
    return <div>{props.children as React.ReactNode}</div>;
  },
  DropdownMenuTrigger: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  DropdownMenuItem: ({
    children,
    onClick,
    disabled,
    className,
  }: {
    children: React.ReactNode;
    onClick?: (event: { preventDefault: () => void }) => void;
    disabled?: boolean;
    className?: string;
  }) => (
    <button
      className={className}
      disabled={disabled}
      onClick={() => onClick?.({ preventDefault: vi.fn() })}
    >
      {children}
    </button>
  ),
}));

vi.mock("@/components/project-database/project-database-tour", () => ({
  useProjectDatabaseTourActiveStep: () =>
    useProjectDatabaseTourActiveStepMock(),
}));

vi.mock("@/constant/project-database", () => ({
  PROJECT_DATABASE_TOUR_STEP_ROW_ACTIONS: "row-actions",
}));

describe("ProjectActionMenu", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    useProjectDatabaseTourActiveStepMock.mockReturnValue(null);
  });

  it("runs the export and delete actions", () => {
    const onExport = vi.fn();
    const onDelete = vi.fn();

    render(
      <ProjectActionMenu
        onExport={onExport}
        onDelete={onDelete}
        isExporting={false}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /export project/i }));
    fireEvent.click(screen.getByRole("button", { name: /delete/i }));

    expect(onExport).toHaveBeenCalledTimes(1);
    expect(onDelete).toHaveBeenCalledTimes(1);
  });

  it("disables export while the project pdf is being created", () => {
    const onExport = vi.fn();

    render(
      <ProjectActionMenu onExport={onExport} onDelete={vi.fn()} isExporting />
    );

    const exportButton = screen.getByRole("button", { name: /exporting/i });
    expect(exportButton).toBeDisabled();

    fireEvent.click(exportButton);
    expect(onExport).not.toHaveBeenCalled();
  });

  it("locks the menu open during the guided tour and adds the tour anchor", () => {
    useProjectDatabaseTourActiveStepMock.mockReturnValue("row-actions");

    render(
      <ProjectActionMenu
        onExport={vi.fn()}
        onDelete={vi.fn()}
        isExporting={false}
        dataTourAnchor
      />
    );

    expect(dropdownMenuMock).toHaveBeenCalledWith(
      expect.objectContaining({
        open: true,
      })
    );
    expect(
      screen.getByRole("button", { name: "Project actions menu" })
    ).toHaveAttribute("data-tour", "project-database-row-actions");
  });
});
