export interface DashboardData {
  id: string;
  title: string;
  proponent: string;
  status: "Successful" | "Pending" | "At Risk";
  overall_success_score: number;
  evaluation_date: "2024-10-07";

  successRate: SuccessRateGraph;
  successFactors: SuccessFactorsGraph;
}

export interface SuccessRateGraph {
  month: string;
  rate: number;
}

export interface SuccessFactorsGraph {
  factor: string;
  impact: number;
}

export interface SectorData {
  factor: string;
  impact: number;
}
