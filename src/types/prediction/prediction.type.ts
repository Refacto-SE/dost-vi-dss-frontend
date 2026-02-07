export interface ProjectProposal {
  project_id: string;
  project_title: string;
  proponent: Proponent;
  evaluation_date: string;
  budget: string;
  duration_months: string;
  overall_success_score: number;
  sector: string;
  status: "Under Review" | "Analyzed" | "Approved" | "Rejected";
  last_updated: string;
  confidence: number;
}

export interface Proponent {
  id: string;
  name: string;
  address: string;
  email: string;
  contact_number: string;
}

export interface ContributingFactor {
  factor: string;
  score: number;
  category: string;
}

export interface KeyMetrics {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

export interface AIAnalysisSummary {
  strengths: string;
  areasForAttention: string;
  marketAssessment: string;
}

export interface ProjectContextType {
  projects: ProjectProposal[];
  selectedProject: ProjectProposal;
  activeProject: ProjectProposal;
  setSelectedProject: (project: ProjectProposal) => void;
  updateProject: (projectId: string, updates: Partial<ProjectProposal>) => void;
}
