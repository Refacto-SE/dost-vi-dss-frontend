export interface ProjectProposal {
  id: string;
  title: string;
  proponent: string;
  sector: string;
  budget: string;
  submissionDate: string;
  status: "Likely Successful" | "Moderate Risk" | "At Risk" | "Needs Revision";
  successRate: number;
  confidence: number;
  /** YYYY-MM-DD; used where only the calendar day is needed */
  analysisDate?: string;
  /** Full ISO instant from the API (e.g. `evaluated_at`); use for real date+time display */
  evaluatedAt?: string;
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
  success_label: "High" | "Medium" | "Low";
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
  setSelectedProject: (project: ProjectProposal) => void;
  getAnalyzedProjects: () => ProjectProposal[];
  updateProject: (projectId: string, updates: Partial<ProjectProposal>) => void;
}

// Factors for Evaluator Feedback field
export const factors = [
  "Technical Viability",
  "Financial Viability",
  "Market Potential",
  "Management Capability",
  "Socio-Economic Impact",
  "Environmental and Health Impact & Gender Sensitivity",
];
