import { LucideIcon } from "lucide-react";

export interface Recommendation {
  id: number;
  category: string;
  title: string;
  description: string;
  impact:
    | "Low"
    | "Medium"
    | "High"
    | "Critical"
    | "Urgent"
    | "Emergency"
    | "Consideration";
  icon: LucideIcon;
  color: string;
  bgColor: string;
  borderColor: string;
  timeframe: string;
  details: string[];
}

export interface ImpactColors {
  High: string;
  Critical: string;
  Urgent: string;
  Medium: string;
  Low: string;
  Consideration: string;
  Emergency: string;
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
