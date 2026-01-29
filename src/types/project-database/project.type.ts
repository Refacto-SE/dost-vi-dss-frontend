export type ProjectClassification =
  | "ongoing"
  | "graduated"
  | "terminated"
  | "withdrawn";

export interface Project {
  id: string;
  title: string;
  company: string;
  sector: string;
  status: string;
  successRate: number;
  lastUpdated: string;
  budget: string;
  classification: ProjectClassification;
}

export interface SimpleDatabasePageProps {
  onNavigate: (page: string) => void;
}

export interface ConfirmDialogState {
  open: boolean;
  projectId: string;
  projectTitle: string;
  newClassification: ProjectClassification;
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
