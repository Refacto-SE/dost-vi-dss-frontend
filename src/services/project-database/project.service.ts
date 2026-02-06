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

// fetch all projects
export async function getProjects(
  params?: GetProjectsParams
): Promise<ProjectListItem[]> {
  type ProjectsListResponse =
    | ProjectListItem[]
    | { data: ProjectListItem[] }
    | ApiResponse<ProjectListItem[]>;
  const response = await api.get<ProjectsListResponse>(
    API_ROUTES.PROJECT.LIST,
    {
      params,
    }
  );
  const body = response.data;
  if (Array.isArray(body)) {
    return body;
  }
  if (typeof body === "object" && body !== null) {
    const wrappedData = (body as { data?: ProjectListItem[] }).data;
    if (Array.isArray(wrappedData)) {
      return wrappedData;
    }
  }
  const correlationId = (body as { correlationId?: string }).correlationId;
  console.error(
    `[${API_ROUTES.PROJECT.LIST}] Unexpected API response shape`,
    body
  );
  throw new Error(
    `Invalid API response for ${API_ROUTES.PROJECT.LIST}${
      correlationId ? ` (correlationId: ${correlationId})` : ""
    }`
  );
}

// search projects
export async function searchProjects(
  params?: SearchProjectsParams
): Promise<ProjectSearchResult[]> {
  type ProjectsSearchResponse =
    | ProjectSearchResult[]
    | { data: ProjectSearchResult[] }
    | ApiResponse<ProjectSearchResult[]>;

  const response = await api.get<ProjectsSearchResponse>(
    API_ROUTES.PROJECT.SEARCH,
    {
      params,
    }
  );
  const body = response.data;
  if (Array.isArray(body)) {
    return body;
  }
  if (typeof body === "object" && body !== null) {
    const wrappedData = (body as { data?: ProjectSearchResult[] }).data;
    if (Array.isArray(wrappedData)) {
      return wrappedData;
    }
  }
  const correlationId = (body as { correlationId?: string }).correlationId;
  console.error(
    `[${API_ROUTES.PROJECT.SEARCH}] Unexpected API response shape`,
    body
  );

  throw new Error(
    `Invalid API response for ${API_ROUTES.PROJECT.SEARCH}${
      correlationId ? ` (correlationId: ${correlationId})` : ""
    }`
  );
}

// update project status
export async function updateProjectStatus({
  projectId,
  status,
}: UpdateProjectStatusParams): Promise<ProjectListItem> {
  const response = await api.patch<ProjectListItem | { data: ProjectListItem }>(
    API_ROUTES.PROJECT.UPDATE_STATUS(String(projectId)),
    { status }
  );
  const body = response.data;
  if (typeof body === "object" && body !== null && "data" in body) {
    return (body as { data: ProjectListItem }).data;
  }
  return body as ProjectListItem;
}
