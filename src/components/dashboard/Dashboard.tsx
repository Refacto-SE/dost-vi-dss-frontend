"use client";

import { TopFactorsGraph } from "./top-factors-graph";
import { SuccessRateGraph } from "./success-rate-graph";
import { SuccessRate, TotalProjects } from "./success-rate-total-projects";
import { RecentEvaluations } from "./recent-evaluations";
import { allDashboardData } from "@/types/dashboard";
import { useProjects } from "@/hooks/dashboard/useDashboard";

export function Dashboard() {
  const { data } = useProjects();
  if (!data) return null;

  const projectData = allDashboardData(data);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SuccessRate successRateVal={projectData} />
        <TotalProjects totalProj={projectData} />
      </div>
      <SuccessRateGraph graphData={projectData} />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopFactorsGraph factorsList={projectData} />
        <RecentEvaluations evaluationList={projectData} />
      </div>
    </div>
  );
}
