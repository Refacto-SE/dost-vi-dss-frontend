/** @vitest-environment jsdom */
import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, describe, expect, it, vi } from "vitest";

const getProjectsMock = vi.hoisted(() => vi.fn());
const searchProjectsMock = vi.hoisted(() => vi.fn());
const updateProjectStatusMock = vi.hoisted(() => vi.fn());
const getStatusCountsMock = vi.hoisted(() => vi.fn());

vi.mock("@/services", () => ({
  projectService: {
    getProjects: (...args: unknown[]) => getProjectsMock(...args),
    searchProjects: (...args: unknown[]) => searchProjectsMock(...args),
    updateProjectStatus: (...args: unknown[]) =>
      updateProjectStatusMock(...args),
    getStatusCounts: (...args: unknown[]) => getStatusCountsMock(...args),
    deleteProject: vi.fn(),
  },
}));

vi.mock("@/stores", () => ({
  useProjectSelection: {
    getState: vi.fn(),
  },
}));

import {
  projectKeys,
  useProjectStatusCounts,
  useProjects,
  useSearchProjects,
  useUpdateProjectStatus,
} from "./useProjects";

function createWrapper(queryClient: QueryClient) {
  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

describe("useProjects", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("loads projects with the given list params", async () => {
    const queryClient = createQueryClient();
    const response = {
      data: [{ id: "1", project_title: "Solar Dryer" }],
      meta: {
        page: 1,
        limit: 10,
        itemCount: 1,
        pageCount: 1,
        totalCount: 1,
        hasPreviousPage: false,
        hasNextPage: false,
      },
    };

    getProjectsMock.mockResolvedValue(response);

    const { result } = renderHook(() => useProjects({ page: 1, limit: 10 }), {
      wrapper: createWrapper(queryClient),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(getProjectsMock).toHaveBeenCalledWith({ page: 1, limit: 10 });
    expect(result.current.data).toEqual(response);
  });

  it("searches only when the search text has content", async () => {
    const queryClient = createQueryClient();
    const response = {
      data: [{ id: "2", project_title: "Smart Farm" }],
      meta: {
        page: 1,
        limit: 5,
        itemCount: 1,
        pageCount: 1,
        totalCount: 1,
        hasPreviousPage: false,
        hasNextPage: false,
      },
    };

    searchProjectsMock.mockResolvedValue(response);

    const { result } = renderHook(
      () => useSearchProjects({ search: "farm", page: 1, limit: 5 }),
      {
        wrapper: createWrapper(queryClient),
      }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(searchProjectsMock).toHaveBeenCalledWith({
      search: "farm",
      page: 1,
      limit: 5,
    });
    expect(result.current.data).toEqual(response);
  });

  it("does not search when the search text is blank", async () => {
    const queryClient = createQueryClient();

    const { result } = renderHook(
      () => useSearchProjects({ search: "   ", page: 1, limit: 5 }),
      {
        wrapper: createWrapper(queryClient),
      }
    );

    await waitFor(() => {
      expect(result.current.fetchStatus).toBe("idle");
    });

    expect(searchProjectsMock).not.toHaveBeenCalled();
  });

  it("updates project status and refreshes the related cache entries", async () => {
    const queryClient = createQueryClient();
    const invalidateQueriesSpy = vi.spyOn(queryClient, "invalidateQueries");
    const updatedProject = {
      id: "3",
      project_title: "Rice Mill Upgrade",
      status: "GRADUATED",
    };

    updateProjectStatusMock.mockResolvedValue(updatedProject);

    const { result } = renderHook(() => useUpdateProjectStatus(), {
      wrapper: createWrapper(queryClient),
    });

    await act(async () => {
      await result.current.mutateAsync({
        projectId: "3",
        status: "GRADUATED",
        repayment_rate: 75,
      });
    });

    expect(updateProjectStatusMock).toHaveBeenCalledWith({
      projectId: "3",
      status: "GRADUATED",
      repayment_rate: 75,
    });
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: projectKeys.lists(),
    });
    expect(invalidateQueriesSpy).toHaveBeenCalledWith({
      queryKey: projectKeys.statusCounts(),
    });
    expect(queryClient.getQueryData(projectKeys.detail("3"))).toEqual(
      updatedProject
    );
  });

  it("returns all project status keys and fills missing counts with zero", async () => {
    const queryClient = createQueryClient();

    getStatusCountsMock.mockResolvedValue({
      INPROGRESS: 5,
      GRADUATED: 2,
    });

    const { result } = renderHook(() => useProjectStatusCounts(), {
      wrapper: createWrapper(queryClient),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.counts).toEqual({
      INPROGRESS: 5,
      GRADUATED: 2,
      TERMINATED: 0,
      WITHDRAWN: 0,
    });
  });
});
