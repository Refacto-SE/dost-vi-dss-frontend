export interface DashboardData {
  evaluation: ProjectEvaluation[];
  successRate: SuccessRateGraph[];
  topFactors: TopFactorsGraph[];
  sectorData: SectorData[];
  statsData: StatsData;
}

export interface ProjectEvaluation {
  id: string;
  title: string;
  proponent: Proponent;
  status: "Successful" | "Pending" | "At Risk";
  overall_success_score: number;
  evaluation_date: string;
}

export interface Proponent {
  id: string;
  name: string;
  address: string;
  email: string;
  contact_number: string;
}

export interface SuccessRateGraph {
  month: string;
  rate: number;
}

export interface TopFactorsGraph {
  factor: string;
  impact: number;
}

export interface SectorData {
  factor: string;
  impact: number;
}

export interface StatsData {
  successRate: number;
  totalProjects: number;
}

export function allDashboardData(data: DashboardData): DashboardData {
  return {
    evaluation: data.evaluation.map((projEval) => ({
      id: projEval.id,
      title: projEval.title,
      proponent: projEval.proponent,
      status: projEval.status,
      evaluation_date: projEval.evaluation_date,
      overall_success_score: projEval.overall_success_score,
    })),
    successRate: data.successRate.map((rate) => ({
      month: rate.month,
      rate: rate.rate,
    })),
    topFactors: data.topFactors.map((factor) => ({
      factor: factor.factor,
      impact: factor.impact,
    })),
    sectorData: data.sectorData.map((sector) => ({
      factor: sector.factor,
      impact: sector.impact,
    })),
    statsData: {
      successRate: data.statsData.successRate,
      totalProjects: data.statsData.totalProjects,
    },
  };
}
