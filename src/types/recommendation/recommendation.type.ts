import { LucideIcon } from "lucide-react";

// Match backend impact_level values exactly
export type ImpactLevel =
  | "Critical Impact"
  | "High Impact"
  | "Medium Impact"
  | "Low Impact";

export interface ImpactColors {
  "Critical Impact": string;
  "High Impact": string;
  "Medium Impact": string;
  "Low Impact": string;
}

export interface RecommendationActionItem {
  id?: string;
  recommendationId?: string;
  description: string;
  displayOrder: number;
}

export interface Recommendation {
  // Stable, unique UI identifier for rendering and local state
  id: string;
  // Backend recommendation UUID used for API mutations
  recommendationId: string | null;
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
  actionItems: RecommendationActionItem[];
}

export interface ProjectProposal {
  id: string;
  title: string;
  proponent: string;
  sector: string;
  budget: string;
  duration: string;
  submissionDate: string;
  status: "Likely Successful" | "Moderate Risk" | "At Risk" | "Needs Revision";
  successRate: number;
  confidence: number;
  analysisDate?: string;
}
