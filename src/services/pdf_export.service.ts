import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import { ExportProjectResponse } from "@/types/pdf-export/export.types";

export async function fetchProjectExportData(
  projectId: string
): Promise<ExportProjectResponse> {
  const response = await api.get<ExportProjectResponse>(
    API_ROUTES.PROJECT.EXPORT(projectId)
  );
  return response.data;
}
