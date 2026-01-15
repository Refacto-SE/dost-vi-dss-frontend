import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  projectService,
  GetProjectsParams,
} from "@/services/project-database/projectService";
import { ProjectClassification } from "@/types/project-database";

// Query keys
export const projectKeys = {
  all: ["projects"] as const,
  lists: () => [...projectKeys.all, "list"] as const,
  list: (params?: GetProjectsParams) =>
    [...projectKeys.lists(), params] as const,
  details: () => [...projectKeys.all, "detail"] as const,
  detail: (id: number) => [...projectKeys.details(), id] as const,
};

// fetch all projects with optional filters
export function useProjects(params?: GetProjectsParams) {
  return useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => projectService.getProjects(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// fetch single project by id
export function useProject(id: number) {
  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: () => projectService.getProjectById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// update project classification
export function useUpdateProjectClassification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: {
      projectId: number;
      classification: ProjectClassification;
    }) => projectService.updateProjectClassification(params),
    onSuccess: (updatedProject) => {
      // Invalidate and refetch projects list
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      // Update the specific project in cache
      queryClient.setQueryData(
        projectKeys.detail(updatedProject.id),
        updatedProject
      );
    },
  });
}

// update project details

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (params: {
      id: number;
      data: Partial<Parameters<typeof projectService.updateProject>[1]>;
    }) => projectService.updateProject(params.id, params.data),
    onSuccess: (updatedProject) => {
      // Invalidate projects list
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      // Update the specific project in cache
      queryClient.setQueryData(
        projectKeys.detail(updatedProject.id),
        updatedProject
      );
    },
  });
}
