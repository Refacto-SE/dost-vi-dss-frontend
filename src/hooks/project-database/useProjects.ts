"use client";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { projectService } from "@/services";
import { useProjectSelection } from "@/stores";
import {
  GetProjectsParams,
  ProjectListItem,
  ProjectStatus,
  SearchProjectsParams,
  StatusCounts,
  UpdateProjectStatusParams,
} from "@/types/project-database";

// Re-export types for convenience
export type { StatusCounts };

const ALL_STATUSES: ProjectStatus[] = [
  "INPROGRESS",
  "GRADUATED",
  "TERMINATED",
  "WITHDRAWN",
];

// Query keys
export const projectKeys = {
  all: ["projects"] as const,
  lists: () => [...projectKeys.all, "list"] as const,
  list: (params?: GetProjectsParams) =>
    [...projectKeys.lists(), params] as const,
  details: () => [...projectKeys.all, "detail"] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
  search: (params?: SearchProjectsParams) =>
    [...projectKeys.all, "search", params] as const,
  statusCounts: () => ["projects", "status-counts"] as const,
};

// fetch all projects
export function useProjects(params?: GetProjectsParams) {
  return useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => projectService.getProjects(params),
    placeholderData: keepPreviousData,
  });
}

// search projects
export function useSearchProjects(params?: SearchProjectsParams) {
  return useQuery({
    queryKey: projectKeys.search(params),
    queryFn: () => projectService.searchProjects(params),
    enabled: !!params?.search?.trim(),
    placeholderData: keepPreviousData,
  });
}

// update project status
export function useUpdateProjectStatus() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: UpdateProjectStatusParams) =>
      projectService.updateProjectStatus(params),
    onSuccess: (updatedProject: ProjectListItem) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: projectKeys.statusCounts(),
      });
      queryClient.setQueryData(
        projectKeys.detail(updatedProject.id),
        updatedProject
      );
    },
  });
}

// update project status counts
export function useProjectStatusCounts() {
  const { data, isLoading, isFetching, isSuccess } = useQuery({
    queryKey: projectKeys.statusCounts(),
    queryFn: () => projectService.getStatusCounts(),
    placeholderData: keepPreviousData,
  });

  const counts: StatusCounts = ALL_STATUSES.reduce((acc, status) => {
    acc[status] = data?.[status] ?? 0;
    return acc;
  }, {} as StatusCounts);

  return { counts, isLoading, isFetching, isSuccess };
}

// delete project
export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (projectId: string) => projectService.deleteProject(projectId),
    onSuccess: (_, deletedProjectId) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.all });
      queryClient.invalidateQueries({
        queryKey: projectKeys.statusCounts(),
      });
      queryClient.removeQueries({
        queryKey: projectKeys.detail(deletedProjectId),
        exact: true,
      });
      queryClient.removeQueries({
        queryKey: ["evaluation", deletedProjectId],
        exact: true,
      });

      const { selectedProjectId, setSelectedProjectId } =
        useProjectSelection.getState();
      if (selectedProjectId === deletedProjectId) {
        setSelectedProjectId(null);
      }
    },
  });
}
