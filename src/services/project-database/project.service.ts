import {
  GetProjectsParams,
  ProjectListItem,
  UpdateProjectClassificationParams,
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
