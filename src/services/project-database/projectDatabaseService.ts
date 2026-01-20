import { apiClient } from "../api";
import { Project, ProjectClassification } from "@/types/project-database";

export interface GetProjectsParams {
  search?: string;
  classification?: ProjectClassification;
  sector?: string;
  status?: string;
  page?: number;
  limit?: number;
}

export interface GetProjectsResponse {
  data: Project[];
  total: number;
  page: number;
  limit: number;
}

export interface UpdateProjectClassificationParams {
  projectId: number;
  classification: ProjectClassification;
}

export interface CreateProjectParams {
  title: string;
  company: string;
  sector: string;
  status: string;
  successRate: number;
  budget: string;
  classification: ProjectClassification;
}

export const projectService = {
  // fetch all projects
  getProjects: async (
    params?: GetProjectsParams
  ): Promise<GetProjectsResponse> => {
    const response = await apiClient.get<GetProjectsResponse>("/api/projects", {
      params,
    });
    return response.data;
  },

  // fetch single project by id
  getProjectById: async (id: number): Promise<Project> => {
    const response = await apiClient.get<Project>(`/api/projects/${id}`);
    return response.data;
  },

  // update project classification
  updateProjectClassification: async ({
    projectId,
    classification,
  }: UpdateProjectClassificationParams): Promise<Project> => {
    const response = await apiClient.patch<Project>(
      `/api/projects/${projectId}/classification`,
      { classification }
    );
    return response.data;
  },

  // update project details
  updateProject: async (
    id: number,
    params: Partial<CreateProjectParams>
  ): Promise<Project> => {
    const response = await apiClient.patch<Project>(
      `/api/projects/${id}`,
      params
    );
    return response.data;
  },
};
