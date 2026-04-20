/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectList } from "./ProjectList";

const projectListItemMock = vi.fn();
const exportPopoverMock = vi.fn();
const useProjectExportMock = vi.fn();

vi.mock("lucide-react", () => ({
  Database: () => <span data-testid="database-icon" />,
  SearchX: () => <span data-testid="search-x-icon" />,
}));

vi.mock("@/components/ui/card", () => ({
  Card: ({ children }: { children: React.ReactNode }) => (
    <section>{children}</section>
  ),
  CardHeader: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  CardTitle: ({ children }: { children: React.ReactNode }) => (
    <h2>{children}</h2>
  ),
  CardDescription: ({ children }: { children: React.ReactNode }) => (
    <p>{children}</p>
  ),
  CardContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/ui/pagination", () => ({
  Pagination: ({ children }: { children: React.ReactNode }) => (
    <nav data-testid="pagination">{children}</nav>
  ),
  PaginationContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  PaginationItem: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  PaginationLink: ({
    children,
    onClick,
    isActive,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    isActive?: boolean;
  }) => (
    <button data-active={isActive ? "true" : "false"} onClick={onClick}>
      {children}
    </button>
  ),
  PaginationPrevious: ({ onClick }: { onClick?: () => void }) => (
    <button aria-label="Previous" onClick={onClick}>
      Previous
    </button>
  ),
  PaginationNext: ({ onClick }: { onClick?: () => void }) => (
    <button aria-label="Next" onClick={onClick}>
      Next
    </button>
  ),
  PaginationEllipsis: () => <span>...</span>,
}));

vi.mock("../list-skeleton", () => ({
  ProjectListSkeleton: () => <div data-testid="project-list-skeleton" />,
}));

vi.mock("@/components/project-database/project-list/export-popover", () => ({
  ExportPopover: (props: Record<string, unknown>) => {
    exportPopoverMock(props);
    return <div data-testid="export-popover" />;
  },
}));

vi.mock("@/hooks/project-database/useProjectExport", () => ({
  useProjectExport: () => useProjectExportMock(),
}));

vi.mock("@/components/project-database/project-list-item", () => ({
  ProjectListItemComponent: (props: Record<string, unknown>) => {
    projectListItemMock(props);
    return (
      <div data-testid="project-list-item">
        {String((props.project as { id: string }).id)}
      </div>
    );
  },
}));

type ProjectListItem = React.ComponentProps<
  typeof ProjectList
>["projects"][number];

describe("ProjectList", () => {
  const defaultProjects: ProjectListItem[] = [
    {
      id: "project-1",
      project_title: "Solar Dryer",
      status: "GRADUATED",
    },
    {
      id: "project-2",
      project_title: "Rice Mill",
      status: "INPROGRESS",
    },
  ];

  const defaultProps = {
    projects: defaultProjects,
    isLoading: false,
    isFetching: false,
    totalProjectsCount: 11,
    totalAllProjects: 20,
    itemCount: 2,
    currentPage: 5,
    pageCount: 10,
    hasNextPage: true,
    hasPreviousPage: true,
    onPageChange: vi.fn(),
    hasSearchTerm: false,
    onClassificationSelect: vi.fn(),
    onNavigate: vi.fn(),
    currentStatus: null,
    searchTerm: "",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    useProjectExportMock.mockReturnValue({
      exportToPdf: vi.fn(),
      exportToExcel: vi.fn(),
      isExportingPdf: false,
      isExportingExcel: true,
      fetchExportCount: vi.fn(),
      filteredCount: 7,
      isFetchingCount: false,
    });
  });

  it("shows the loading state first", () => {
    render(<ProjectList {...defaultProps} isLoading />);

    expect(screen.getByText("Project Proposals")).toBeInTheDocument();
    expect(screen.getByTestId("project-list-skeleton")).toBeInTheDocument();
    expect(screen.queryByTestId("project-list-item")).not.toBeInTheDocument();
  });

  it("renders project items, picks the in-progress row for the tour anchor, and passes export props", () => {
    render(<ProjectList {...defaultProps} />);

    expect(screen.getAllByTestId("project-list-item")).toHaveLength(2);
    expect(projectListItemMock).toHaveBeenNthCalledWith(
      1,
      expect.objectContaining({
        project: expect.objectContaining({ id: "project-1" }),
        isTourRowAnchor: false,
      })
    );
    expect(projectListItemMock).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        project: expect.objectContaining({ id: "project-2" }),
        isTourRowAnchor: true,
      })
    );

    expect(exportPopoverMock).toHaveBeenCalledWith(
      expect.objectContaining({
        totalProjects: 20,
        isExportingExcel: true,
        filteredCount: 7,
      })
    );
  });

  it("shows the right empty-state messages", () => {
    const { rerender } = render(
      <ProjectList
        {...defaultProps}
        projects={[]}
        totalProjectsCount={0}
        itemCount={0}
      />
    );

    expect(
      screen.getByText("No projects in the database yet")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Add your first project to get started.")
    ).toBeInTheDocument();

    rerender(
      <ProjectList
        {...defaultProps}
        projects={[]}
        itemCount={0}
        totalProjectsCount={11}
        hasSearchTerm
        currentStatus="GRADUATED"
      />
    );

    expect(
      screen.getByText("No Graduated projects found.")
    ).toBeInTheDocument();
  });

  it("builds pagination with ellipsis and handles page changes", () => {
    render(<ProjectList {...defaultProps} />);

    expect(screen.getByTestId("pagination")).toBeInTheDocument();
    expect(screen.getAllByText("...")).toHaveLength(2);

    fireEvent.click(screen.getByRole("button", { name: "Previous" }));
    fireEvent.click(screen.getByRole("button", { name: "4" }));
    fireEvent.click(screen.getByRole("button", { name: "10" }));
    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    expect(defaultProps.onPageChange).toHaveBeenNthCalledWith(1, 4);
    expect(defaultProps.onPageChange).toHaveBeenNthCalledWith(2, 4);
    expect(defaultProps.onPageChange).toHaveBeenNthCalledWith(3, 10);
    expect(defaultProps.onPageChange).toHaveBeenNthCalledWith(4, 6);
  });
});
