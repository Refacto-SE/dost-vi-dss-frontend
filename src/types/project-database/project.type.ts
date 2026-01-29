export type ProjectStatus =
  | "INPROGRESS"
  | "GRADUATED"
  | "TERMINATED"
  | "WITHDRAWN";

export interface SimpleDatabasePageProps {
  onNavigate: (page: string) => void;
}

export interface ConfirmDialogState {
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
  status?: ProjectStatus;
  created_at?: string;
  overall_success_rate?: number;
  budget?: number;
  duration_months?: number;
  sector?: string;
  proponent?: Proponent;
}

export interface GetProjectsParams {
  status?: "INPROGRESS" | "TERMINATED" | "GRADUATED" | "WITHDRAWN";
  proponent_id?: string;
}

export interface GetProjectsResponse {
  data: ProjectListItem[];
}

export interface UpdateProjectStatusParams {
  projectId: string;
  status: ProjectStatus;
}

export interface CreateProjectParams {
  title: string;
  company: string;
  sector: string;
  status: ProjectStatus;
  successRate: number;
  budget: string;
}

export interface SearchProjectsParams {
  query?: string;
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
  status?: ProjectStatus;
  created_at?: string;
  overall_success_score?: number;
  budget?: number;
  duration_months?: number;
  sector?: string;
  proponent?: Proponent;
}

export interface GetProjectsParams {
  status?: string;
  proponent_id?: string;
}

export interface GetProjectsResponse {
  data: Project[];
}

export interface UpdateProjectClassificationParams {
  projectId: string;
  classification: ProjectStatus;
}

export interface CreateProjectParams {
  title: string;
  company: string;
  sector: string;
  status: ProjectStatus;
  successRate: number;
  budget: string;
}

export type ProjectStatus = string;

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
  status?: ProjectStatus;
  created_at?: string;
  overall_success_score?: number;
  budget?: number;
  duration_months?: number;
  sector?: string;
  proponent?: Proponent;
}

// -----------------------------
// Service contracts (Project DB)
// -----------------------------

export interface GetProjectsParams {
  status?: string;
  proponent_id?: string;
}

export interface GetProjectsResponse {
  data: Project[];
  total: number;
  page: number;
  limit: number;
}

export interface UpdateProjectClassificationParams {
  projectId: string;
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
