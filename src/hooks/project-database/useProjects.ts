"use client";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { projectService } from "@/services/project-database";
import {
  GetProjectsParams,
  SearchProjectsParams,
  UpdateProjectStatusParams,
} from "@/types/project-database";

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
    enabled: !!params?.query?.trim(),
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
      queryClient.setQueryData(
        projectKeys.detail(updatedProject.id),
        updatedProject
      );
    },
  });
}

// delete project
export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (projectId: string) => projectService.deleteProject(projectId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
    },
  });
}
