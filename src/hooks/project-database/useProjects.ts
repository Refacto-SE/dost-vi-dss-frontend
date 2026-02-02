import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { projectService } from "@/services/project-database";
import { GetProjectsParams, ProjectStatus } from "@/types/project-database";

// Query keys
export const projectKeys = {
  all: ["projects"] as const,
  lists: () => [...projectKeys.all, "list"] as const,
  list: (params?: GetProjectsParams) =>
    [...projectKeys.lists(), params] as const,
  details: () => [...projectKeys.all, "detail"] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
};

// fetch all projects
export function useProjects(params?: GetProjectsParams) {
  return useQuery({
    queryKey: projectKeys.list(params),
    queryFn: () => projectService.getProjects(params),
  });
}

// update project classification
export function useUpdateProjectClassification() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (params: {
      projectId: string;
      classification: ProjectStatus;
    }) => projectService.updateProjectClassification(params),
    onSuccess: (updatedProject) => {
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      const project = updatedProject as { id: string };
      queryClient.setQueryData(projectKeys.detail(project.id), project);
    },
  });
}
