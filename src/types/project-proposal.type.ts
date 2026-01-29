export interface ProjectProposal {
  id: string;
  title: string;
  proponent: string;
  sector: string;
  budget: string;
  duration: string;
  submissionDate: string;
  status: "Under Review" | "Analyzed" | "Approved" | "Rejected";
  successRate: number;
  confidence: number;
  analysisDate?: string;
}
