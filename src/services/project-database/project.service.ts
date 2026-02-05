import {
  GetProjectsParams,
  ProjectListItem,
  UpdateProjectStatusParams,
  SearchProjectsParams,
  ProjectSearchResult,
} from "@/types/project-database";
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import type { ApiResponse } from "@/types/api";
import {
  unwrapApiResponse,
  unwrapSingleApiResponse,
  ensureSuccessRate,
} from "@/utils/project-database/projectDatabaseHelper";

// Fetch all projects
export async function getProjects(
  params?: GetProjectsParams
): Promise<ProjectListItem[]> {
  const response = await api.get<
    | ProjectListItem[]
    | { data: ProjectListItem[] }
    | ApiResponse<ProjectListItem[]>
  >(API_ROUTES.PROJECT.LIST, { params });

  const projects = unwrapApiResponse(response.data, API_ROUTES.PROJECT.LIST);
  return projects.map(ensureSuccessRate);
}

// fetch project by id
export async function getProjectById(id: string): Promise<ProjectListItem> {
  const response = await api.get<ProjectListItem | { data: ProjectListItem }>(
    API_ROUTES.PROJECT.BY_ID(String(id))
  );

  const body = response.data;
  if (typeof body === "object" && body !== null && "data" in body) {
    return (body as { data: ProjectListItem }).data;
  }
  return body as ProjectListItem;
}

// fetch project by id
export async function getProjectById(id: string): Promise<ProjectListItem> {
  const response = await api.get<ProjectListItem | { data: ProjectListItem }>(
    API_ROUTES.PROJECT.BY_ID(String(id))
  );

  const body = response.data;
  if (typeof body === "object" && body !== null && "data" in body) {
    return (body as { data: ProjectListItem }).data;
  }
  return body as ProjectListItem;
}

// search projects
export async function searchProjects(
  params?: SearchProjectsParams
): Promise<ProjectSearchResult[]> {
  const response = await api.get<
    | ProjectSearchResult[]
    | { data: ProjectSearchResult[] }
    | ApiResponse<ProjectSearchResult[]>
  >(API_ROUTES.PROJECT.SEARCH, { params });

  const results = unwrapApiResponse(response.data, API_ROUTES.PROJECT.SEARCH);
  return results.map(ensureSuccessRate);
}

// Update project status
export async function updateProjectStatus({
  projectId,
  status,
}: UpdateProjectStatusParams): Promise<ProjectListItem> {
  const id = Number(projectId);
  if (!projectId || id <= 0) {
    throw new Error("Invalid projectId");
  }

  const response = await api.patch<ProjectListItem | { data: ProjectListItem }>(
    API_ROUTES.PROJECT.UPDATE_STATUS(String(projectId)),
    { status }
  );

  const project = unwrapSingleApiResponse(response.data);
  return ensureSuccessRate(project);
}
