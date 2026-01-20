export type ProjectClassification =
  | "ongoing"
  | "graduated"
  | "terminated"
  | "withdrawn";

export interface Project {
  id: number;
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
  projectId: number;
  projectTitle: string;
  newClassification: ProjectClassification;
}
