/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const routerPushMock = vi.fn();
const createQueryStringMock = vi.fn();
const buildListParamsMock = vi.fn();
const useProjectsMock = vi.fn();
const useUpdateProjectStatusMock = vi.fn();
const useProjectStatusCountsMock = vi.fn();
const searchCardMock = vi.fn();
const summaryCardsMock = vi.fn();
const projectListMock = vi.fn();
const confirmationDialogMock = vi.fn();
const tourProviderMock = vi.fn();
const statusCounts = {
  INPROGRESS: 2,
  GRADUATED: 1,
  TERMINATED: 1,
  WITHDRAWN: 0,
};
const listMeta = {
  page: 2,
  pageCount: 3,
  totalCount: 11,
  hasNextPage: true,
  hasPreviousPage: true,
};
const renderPage = () => render(<SimpleDatabasePage onNavigate={vi.fn()} />);

let searchParamValues: Record<string, string | null> = {};

vi.mock("lucide-react", () => ({
  Database: () => <span data-testid="database-icon" />,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: routerPushMock,
  }),
  useSearchParams: () => ({
    get: (key: string) => searchParamValues[key] ?? null,
  }),
  usePathname: () => "/projects",
}));

vi.mock("@/utils/project-database/queryParamHelper", () => ({
  createQueryString: (...args: unknown[]) => createQueryStringMock(...args),
  buildListParams: (...args: unknown[]) => buildListParamsMock(...args),
}));

vi.mock("@/hooks/project-database", () => ({
  useProjects: (...args: unknown[]) => useProjectsMock(...args),
  useUpdateProjectStatus: () => useUpdateProjectStatusMock(),
  useProjectStatusCounts: () => useProjectStatusCountsMock(),
}));

vi.mock("@/components/project-database/search-project", () => ({
  SearchCard: (props: Record<string, unknown>) => {
    searchCardMock(props);
    const onSearchChange = props.onSearchChange as (value: string) => void;
    return (
      <button onClick={() => onSearchChange("x".repeat(120))}>
        Change search
      </button>
    );
  },
}));

vi.mock("@/components/project-database/summary-cards", () => ({
  SummaryCards: (props: Record<string, unknown>) => {
    summaryCardsMock(props);
    const onStatusSelect = props.onStatusSelect as (status: string) => void;
    return (
      <div>
        <button onClick={() => onStatusSelect("GRADUATED")}>
          Select graduated
        </button>
        <button onClick={() => onStatusSelect("TERMINATED")}>
          Select terminated
        </button>
      </div>
    );
  },
}));

vi.mock("@/components/project-database/project-list/list", () => ({
  ProjectList: (props: Record<string, unknown>) => {
    projectListMock(props);
    const onClassificationSelect = props.onClassificationSelect as (
      id: string,
      title: string,
      status: string
    ) => void;
    return (
      <div>
        <button
          onClick={() =>
            onClassificationSelect("project-1", "Solar Dryer", "GRADUATED")
          }
        >
          Choose graduated
        </button>
        <button
          onClick={() =>
            onClassificationSelect("project-1", "Solar Dryer", "INPROGRESS")
          }
        >
          Choose in progress
        </button>
      </div>
    );
  },
}));

vi.mock("@/components/ui/confirmation-dialog", () => ({
  ConfirmationDialog: (props: Record<string, unknown>) => {
    confirmationDialogMock(props);
    return props.open ? (
      <div>
        <div data-testid="confirm-dialog">{String(props.title)}</div>
        <button onClick={() => (props.onConfirm as () => void)()}>
          Confirm
        </button>
      </div>
    ) : null;
  },
}));

vi.mock("@/components/project-database/project-database-tour", () => ({
  ProjectDatabaseTourProvider: ({
    children,
    tourEnabled,
  }: {
    children: React.ReactNode;
    tourEnabled: boolean;
  }) => {
    tourProviderMock({ tourEnabled });
    return <div data-testid="tour-provider">{children}</div>;
  },
}));

import { SimpleDatabasePage } from "./ProjectDatabase";

describe("SimpleDatabasePage", () => {
  const mutateAsyncMock = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
    searchParamValues = {
      page: "2",
      status: "graduated",
      q: "  solar project  ",
    };
    createQueryStringMock.mockReturnValue("page=1");
    buildListParamsMock.mockReturnValue({
      page: 2,
      limit: 5,
      search: "solar project",
      status: "GRADUATED",
    });
    useProjectsMock.mockReturnValue({
      data: {
        data: [
          {
            id: "project-1",
            project_title: "Solar Dryer",
            status: "INPROGRESS",
          },
        ],
        meta: listMeta,
      },
      isLoading: false,
      isFetching: false,
    });
    useUpdateProjectStatusMock.mockReturnValue({
      mutateAsync: mutateAsyncMock,
      isPending: false,
    });
    useProjectStatusCountsMock.mockReturnValue({
      counts: statusCounts,
      isLoading: false,
      isFetching: false,
      isSuccess: true,
    });
  });

  it("builds the list params and passes derived data to child components", () => {
    renderPage();
    expect(buildListParamsMock).toHaveBeenCalledWith(
      2,
      5,
      "solar project",
      "GRADUATED"
    );

    expect(searchCardMock).toHaveBeenCalledWith(
      expect.objectContaining({
        searchTerm: "  solar project  ",
      })
    );

    expect(summaryCardsMock).toHaveBeenCalledWith(
      expect.objectContaining({
        statusCounts,
        selectedStatus: "GRADUATED",
      })
    );

    expect(projectListMock).toHaveBeenCalledWith(
      expect.objectContaining({
        totalProjectsCount: 11,
        totalAllProjects: 4,
        itemCount: 1,
        currentPage: 2,
        pageCount: 3,
        hasSearchTerm: true,
        currentStatus: "GRADUATED",
      })
    );

    expect(tourProviderMock).toHaveBeenCalledWith({ tourEnabled: true });
  });

  it("updates the url when the search term changes", () => {
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: "Change search" }));

    expect(createQueryStringMock).toHaveBeenCalledWith(
      expect.any(Object),
      expect.objectContaining({
        q: "x".repeat(100),
        page: 1,
      })
    );
    expect(routerPushMock).toHaveBeenCalledWith("/projects?page=1", {
      scroll: false,
    });
  });

  it("toggles the status filter in the url", () => {
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: "Select graduated" }));
    expect(createQueryStringMock).toHaveBeenLastCalledWith(
      expect.any(Object),
      expect.objectContaining({
        status: null,
        page: 1,
      })
    );

    fireEvent.click(screen.getByRole("button", { name: "Select terminated" }));
    expect(createQueryStringMock).toHaveBeenLastCalledWith(
      expect.any(Object),
      expect.objectContaining({
        status: "terminated",
        page: 1,
      })
    );
  });

  it("opens the confirmation dialog and updates the classification after confirm", async () => {
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: "Choose graduated" }));

    expect(screen.getByTestId("confirm-dialog")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));

    await waitFor(() => {
      expect(mutateAsyncMock).toHaveBeenCalledWith({
        projectId: "project-1",
        status: "GRADUATED",
      });
    });
  });

  it("does not open the confirmation dialog for in-progress classification", () => {
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: "Choose in progress" }));

    expect(screen.queryByTestId("confirm-dialog")).not.toBeInTheDocument();
    expect(confirmationDialogMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        open: false,
      })
    );
  });
});
