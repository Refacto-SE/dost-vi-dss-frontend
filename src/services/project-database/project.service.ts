import {
  GetProjectsParams,
  ProjectListItem,
  UpdateProjectClassificationParams,
  SearchProjectsParams,
  ProjectSearchResult,
} from "@/types/project-database";
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";

// fetch all projects
export async function getProjects(
  params?: GetProjectsParams
): Promise<ProjectListItem[]> {
  const response = await api.get<
    ProjectListItem[] | { data: ProjectListItem[] }
  >(API_ROUTES.PROJECT.LIST, {
    params,
  });

  const body = response.data;
  if (Array.isArray(body)) {
    return body;
  }
  if (
    typeof body === "object" &&
    body !== null &&
    Array.isArray((body as { data?: ProjectListItem[] }).data)
  ) {
    return (body as { data: ProjectListItem[] }).data;
  }
  return [];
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
    ProjectSearchResult[] | { data: ProjectSearchResult[] }
  >(API_ROUTES.PROJECT.SEARCH, {
    params,
  });

  const body = response.data;
  if (Array.isArray(body)) {
    return body;
  }
  if (
    typeof body === "object" &&
    body !== null &&
    Array.isArray((body as { data?: ProjectSearchResult[] }).data)
  ) {
    return (body as { data: ProjectSearchResult[] }).data;
  }
  return [];
}

// update project classification
export async function updateProjectClassification({
  projectId,
  classification,
}: UpdateProjectClassificationParams): Promise<ProjectListItem> {
  const response = await api.patch<ProjectListItem | { data: ProjectListItem }>(
    API_ROUTES.PROJECT.UPDATE_STATUS(String(projectId)),
    { status: classification }
  );
  const body = response.data;
  if (typeof body === "object" && body !== null && "data" in body) {
    return (body as { data: ProjectListItem }).data;
  }
  return body as ProjectListItem;
}
