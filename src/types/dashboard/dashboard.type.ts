export interface DashboardData {
  evaluation: ProjectEvaluation[];
  successRate: SuccessRateGraph[];
  topFactors: TopFactorsGraph[];
  statsData: StatsData;
}

export interface ProjectEvaluation {
  id: string;
  project_id: string;
  title: string;
  proponent: string;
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

export interface StatsData {
  evaluatedProjects: number;
  successfulProjects: number;
  successRate: number | null;
  totalProjects: number;
}

// Database response format
export interface DashboardDBFormat {
  dashboard_stats: {
    evaluated_projects: number;
    successful_projects: number;
    success_rate: number;
    total_projects: number;
  };
  monthly_success_rate: { month: string; average_success_rate: number }[];
  recent_evaluations: {
    id?: string;
    project_id?: string;
    project_title: string;
    proponent: string;
    evaluation_status: string;
    created_at: string;
    success_rate: number;
  }[];
  top_success_factors: { factor: string; impact_score: number }[];
}

// maps Database data to UI format
export function allDashboardData(data: DashboardDBFormat): DashboardData {
  return {
    evaluation: (data.recent_evaluations ?? []).map((projEval) => ({
      id: projEval.id ?? "",
      project_id: projEval.project_id ?? "",
      title: projEval.project_title,
      proponent: projEval.proponent,
      status: projEval.evaluation_status as
        | "Successful"
        | "Pending"
        | "At Risk",
      evaluation_date: projEval.created_at,
      overall_success_score: projEval.success_rate,
    })),
    successRate: (data.monthly_success_rate ?? []).map((rate) => ({
      month: rate.month,
      rate: rate.average_success_rate,
    })),
    topFactors: (data.top_success_factors ?? []).map((factor) => ({
      factor: factor.factor,
      impact: factor.impact_score,
    })),
    statsData: {
      evaluatedProjects: data.dashboard_stats?.evaluated_projects ?? 0,
      successfulProjects: data.dashboard_stats?.successful_projects ?? 0,
      successRate: data.dashboard_stats?.success_rate,
      totalProjects: data.dashboard_stats?.total_projects ?? 0,
    },
  };
}
