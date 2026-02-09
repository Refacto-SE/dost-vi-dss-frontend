import { LucideIcon } from "lucide-react";
export type { ProjectProposal } from "@/types/prediction/prediction.type";

// Match backend impact_level values exactly
export type ImpactLevel = "low" | "medium" | "high" | "critical";

export interface ImpactColors {
  low: string;
  medium: string;
  high: string;
  critical: string;
}

export interface Recommendation {
  id: number;
  category: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  impact: ImpactLevel;
  icon: LucideIcon;
  color: string;
  bgColor: string;
  borderColor: string;
  score: number;
  suggestedActions: string[];
  details: string[];
}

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
