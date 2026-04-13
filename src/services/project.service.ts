import {
  GetProjectsParams,
  PaginatedProjectSearchResponse,
  PaginatedProjectsResponse,
  ProjectListItem,
  ProjectSearchResult,
  SearchProjectsParams,
  StatusCounts,
  UpdateProjectStatusParams,
} from "@/types/project-database";
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import type { ApiPaginationMeta, ApiResponse } from "@/types/api";
import {
  unwrapPaginatedApiResponse,
  unwrapSingleApiResponse,
} from "@/utils/project-database/projectDatabaseHelper";

// Fetch all projects
export async function getProjects(
  params?: GetProjectsParams
): Promise<PaginatedProjectsResponse> {
  const response = await api.get<
    | ProjectListItem[]
    | { data: ProjectListItem[]; meta?: ApiPaginationMeta }
    | ApiResponse<ProjectListItem[], ApiPaginationMeta>
  >(API_ROUTES.PROJECT.LIST, { params });

  return unwrapPaginatedApiResponse(response.data, API_ROUTES.PROJECT.LIST);
}

// Search projects (uses same endpoint with search parameter)
export async function searchProjects(
  params?: SearchProjectsParams
): Promise<PaginatedProjectSearchResponse> {
  const response = await api.get<
    | ProjectSearchResult[]
    | { data: ProjectSearchResult[]; meta?: ApiPaginationMeta }
    | ApiResponse<ProjectSearchResult[], ApiPaginationMeta>
  >(API_ROUTES.PROJECT.LIST, { params });

  return unwrapPaginatedApiResponse(response.data, API_ROUTES.PROJECT.LIST);
}

// Update project status
export async function updateProjectStatus(
  params: UpdateProjectStatusParams
): Promise<ProjectListItem> {
  const { projectId, status } = params;
  const id = Number(projectId);
  if (!projectId || id <= 0) {
    throw new Error("Invalid projectId");
  }

  const body =
    "repayment_rate" in params
      ? { status, repayment_rate: params.repayment_rate }
      : { status };

  const response = await api.patch<ProjectListItem | { data: ProjectListItem }>(
    API_ROUTES.PROJECT.UPDATE_STATUS(String(projectId)),
    body
  );

  const project = unwrapSingleApiResponse(response.data);
  return project;
}

// get project status counts
export async function getStatusCounts(): Promise<StatusCounts> {
  const response = await api.get<ApiResponse<StatusCounts>>(
    API_ROUTES.PROJECT.STATUS_COUNTS
  );
  return unwrapSingleApiResponse(response.data);
}

// Delete a project
export async function deleteProject(projectId: string): Promise<void> {
  if (!projectId) {
    throw new Error("Invalid projectId");
  }

  await api.delete(API_ROUTES.PROJECT.DELETE(projectId));
}

// Project service object
export const projectService = {
  getProjects,
  searchProjects,
  updateProjectStatus,
  getStatusCounts,
  deleteProject,
};
