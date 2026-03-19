import { beforeEach, describe, expect, it, vi } from "vitest";
import { projectKeys, useDeleteProject } from "./useProjects";

interface DeleteMutationOptionsLike {
  onSuccess?: (
    data: unknown,
    variables: string,
    context: unknown,
    mutationContext: unknown
  ) => void;
}

const mockInvalidateQueries = vi.fn();
const mockRemoveQueries = vi.fn();
const mockUseMutation = vi.fn((options) => options);
const mockDeleteProject = vi.fn();
const mockSetSelectedProjectId = vi.fn();
const mockGetState = vi.fn();

vi.mock("@/services", () => ({
  projectService: {
    deleteProject: (projectId: string) => mockDeleteProject(projectId),
  },
}));

vi.mock("@tanstack/react-query", () => ({
  keepPreviousData: undefined,
  useQuery: vi.fn(),
  useQueryClient: () => ({
    invalidateQueries: mockInvalidateQueries,
    removeQueries: mockRemoveQueries,
  }),
  useMutation: (options: unknown) => mockUseMutation(options),
}));

vi.mock("@/stores", () => ({
  useProjectSelection: {
    getState: () => mockGetState(),
  },
}));

describe("useDeleteProject", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("invalidates project queries and clears caches for deleted project", () => {
    mockGetState.mockReturnValue({
      selectedProjectId: "proj-1",
      setSelectedProjectId: mockSetSelectedProjectId,
    });

    useDeleteProject();

    const mutationOptions = mockUseMutation.mock.calls[0]?.[0] as
      | DeleteMutationOptionsLike
      | undefined;

    mutationOptions?.onSuccess?.(undefined, "proj-1", undefined, undefined);

    expect(mockInvalidateQueries).toHaveBeenCalledWith({
      queryKey: projectKeys.all,
    });
    expect(mockInvalidateQueries).toHaveBeenCalledWith({
      queryKey: projectKeys.statusCounts(),
    });
    expect(mockRemoveQueries).toHaveBeenCalledWith({
      queryKey: projectKeys.detail("proj-1"),
      exact: true,
    });
    expect(mockRemoveQueries).toHaveBeenCalledWith({
      queryKey: ["evaluation", "proj-1"],
      exact: true,
    });
    expect(mockSetSelectedProjectId).toHaveBeenCalledWith(null);
  });

  it("keeps selection when a different project is deleted", () => {
    mockGetState.mockReturnValue({
      selectedProjectId: "proj-2",
      setSelectedProjectId: mockSetSelectedProjectId,
    });

    useDeleteProject();

    const mutationOptions = mockUseMutation.mock.calls[0]?.[0] as
      | DeleteMutationOptionsLike
      | undefined;

    mutationOptions?.onSuccess?.(undefined, "proj-1", undefined, undefined);

    expect(mockSetSelectedProjectId).not.toHaveBeenCalled();
  });
});
