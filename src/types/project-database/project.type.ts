import type { ApiPaginationMeta } from "@/types/api";

export type ProjectStatus =
  | "INPROGRESS"
  | "GRADUATED"
  | "TERMINATED"
  | "WITHDRAWN";

export interface SimpleDatabasePageProps {
  onNavigate: (page: string) => void;
}

export type StatusCounts = Record<ProjectStatus, number>;

export interface StatusUpdateDialogState {
  open: boolean;
  projectId: string;
  projectTitle: string;
  newStatus: ProjectStatus;
}

export interface Proponent {
  id: string;
  name: string;
  email?: string;
  address?: string;
  contact_number?: string;
}

export interface ProjectListItem {
  id: string;
  proponent_id?: string;
  project_title?: string;
  proponent_name?: string;
  status?: ProjectStatus;
  created_at?: string;
  last_updated?: string;
  overall_success_rate?: number;
  repayment_rate?: number;
  budget?: number;
  duration_months?: number;
  sector?: string;
  status_label?: string;
}

export interface GetProjectsParams {
  search?: string;
  status?: "INPROGRESS" | "TERMINATED" | "GRADUATED" | "WITHDRAWN";
  proponent_id?: string;
  page?: number;
  limit?: number;
  view?: "minimal";
}

export interface GetProjectsResponse {
  data: ProjectListItem[];
  meta?: ApiPaginationMeta;
}

type TerminalProjectStatus = Exclude<ProjectStatus, "INPROGRESS">;

export type UpdateProjectStatusParams =
  | {
      projectId: string;
      status: "INPROGRESS";
    }
  | {
      projectId: string;
      status: TerminalProjectStatus;
      repayment_rate: number;
    };

export interface CreateProjectParams {
  title: string;
  company: string;
  sector: string;
  status: ProjectStatus;
  successRate: number;
  budget: string;
}

export interface SearchProjectsParams {
  search?: string;
  status?: "INPROGRESS" | "TERMINATED" | "GRADUATED" | "WITHDRAWN";
  proponent_id?: string;
  page?: number;
  limit?: number;
  view?: "minimal";
}

export interface ProjectSearchResult {
  id: string;
  proponent_id?: string;
  project_title?: string;
  status?: ProjectStatus;
  created_at?: string;
  prediction_summary?: string | null;
  overall_success_rate?: number;
  budget?: number;
  duration_months?: number;
  sector?: string;
  status_label?: string;
}

export interface PaginatedProjectsResponse {
  data: ProjectListItem[];
  meta: ApiPaginationMeta;
}

export interface PaginatedProjectSearchResponse {
  data: ProjectSearchResult[];
  meta: ApiPaginationMeta;
}
