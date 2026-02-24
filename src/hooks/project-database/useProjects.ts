"use client";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
  useQueries,
} from "@tanstack/react-query";
import { projectService } from "@/services/project-database";
import {
  GetProjectsParams,
  ProjectStatus,
  SearchProjectsParams,
  UpdateProjectStatusParams,
} from "@/types/project-database";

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
  statusCount: (status: ProjectStatus) =>
    [...projectKeys.all, "statusCount", status] as const,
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
    onSuccess: (updatedProject) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: [...projectKeys.all, "statusCount"],
      });
      queryClient.setQueryData(
        projectKeys.detail(updatedProject.id),
        updatedProject
      );
    },
  });
}

// Fetch total counts per status using lightweight limit=1 queries
export type StatusCounts = Record<ProjectStatus, number>;

export function useProjectStatusCounts() {
  const results = useQueries({
    queries: ALL_STATUSES.map((status) => ({
      queryKey: projectKeys.statusCount(status),
      queryFn: () => projectService.getProjects({ status, page: 1, limit: 1 }),
      placeholderData: keepPreviousData,
    })),
  });

  const isLoading = results.some((r) => r.isLoading);
  const isFetching = results.some((r) => r.isFetching);

  const counts: StatusCounts = ALL_STATUSES.reduce((acc, status, idx) => {
    acc[status] = results[idx].data?.meta?.totalCount ?? 0;
    return acc;
  }, {} as StatusCounts);

  return { counts, isLoading, isFetching };
}

// delete project
export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (projectId: string) => projectService.deleteProject(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      queryClient.invalidateQueries({
        queryKey: [...projectKeys.all, "statusCount"],
      });
    },
  });
}
