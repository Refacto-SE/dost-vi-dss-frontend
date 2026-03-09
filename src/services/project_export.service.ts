import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";

export interface ProjectExportData {
  project_title: string;
  company_name: string;
  sector: string;
  budget: string | number;
  success_score: number;
  status_label: string;
  evaluated_at: string;
  project_status: string;
}

export interface ExportProjectsParams {
  range?: string; // "quarterly", "semiannual", "annual", "all"
  startDate?: string; // YYYY-MM-DD
  endDate?: string; // YYYY-MM-DD
}

export async function exportAllProjects(
  params: ExportProjectsParams,
  signal?: AbortSignal
): Promise<ProjectExportData[]> {
  const response = await api.get<{
    success: boolean;
    statusCode: number;
    message: string;
    data: ProjectExportData[];
  }>(API_ROUTES.PROJECT.EXPORT_ALL, {
    params,
    signal,
  });

  return response.data?.data || [];
}

export const projectExportService = {
  exportAllProjects,
};
