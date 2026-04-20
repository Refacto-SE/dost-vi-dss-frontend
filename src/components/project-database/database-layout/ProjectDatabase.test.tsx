/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildListParamsMock,
  createQueryStringMock,
  listMeta,
  mockState,
  projectListMock,
  routerPushMock,
  searchCardMock,
  statusCounts,
  summaryCardsMock,
  tourProviderMock,
  useProjectStatusCountsMock,
  useProjectsMock,
  useUpdateProjectStatusMock,
} from "./ProjectDatabase.test.mocks";

import { SimpleDatabasePage } from "./ProjectDatabase";

const renderPage = () => render(<SimpleDatabasePage onNavigate={vi.fn()} />);

describe("SimpleDatabasePage", () => {
  const mutateAsyncMock = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
    mockState.searchParamValues = {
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
    mutateAsyncMock.mockResolvedValue({});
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
      expect.objectContaining({ searchTerm: "  solar project  " })
    );
    expect(summaryCardsMock).toHaveBeenCalledWith(
      expect.objectContaining({ statusCounts, selectedStatus: "GRADUATED" })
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
      expect.objectContaining({ q: "x".repeat(100), page: 1 })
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
      expect.objectContaining({ status: null, page: 1 })
    );
    fireEvent.click(screen.getByRole("button", { name: "Select terminated" }));
    expect(createQueryStringMock).toHaveBeenLastCalledWith(
      expect.any(Object),
      expect.objectContaining({ status: "terminated", page: 1 })
    );
  });

  it("opens the repayment rate dialog and updates the status after confirm", async () => {
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: "Choose graduated" }));

    expect(screen.getByTestId("alert-dialog")).toBeDefined();
    expect(screen.getByTestId("alert-dialog-title")?.textContent).toContain(
      "Mark as Graduated"
    );

    fireEvent.change(screen.getByLabelText("Repayment Rate(%)"), {
      target: { value: "50" },
    });

    fireEvent.click(screen.getByRole("button", { name: "Confirm" }));

    await waitFor(() => {
      expect(mutateAsyncMock).toHaveBeenCalledWith({
        projectId: "project-1",
        status: "GRADUATED",
        repayment_rate: 50,
      });
    });
  });

  it("directly updates status for in-progress classification without dialog", () => {
    renderPage();

    fireEvent.click(screen.getByRole("button", { name: "Choose in progress" }));

    expect(screen.queryByTestId("alert-dialog")).toBeNull();
    expect(mutateAsyncMock).toHaveBeenCalledWith({
      projectId: "project-1",
      status: "INPROGRESS",
    });
  });
});
