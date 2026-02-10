"use client";

import { TopFactorsGraph } from "./top-factors-graph";
import { SuccessRateGraph } from "./success-rate-graph";
import { SuccessRate, TotalProjects } from "./success-rate-total-projects";
import { RecentEvaluations } from "./recent-evaluations";
import { allDashboardData } from "@/types/dashboard";
import { useProjects } from "@/hooks/dashboard/useDashboard";
import { DashboardSkeleton } from "./DashboardSkeleton";

export function Dashboard() {
  const { data, isLoading } = useProjects();

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (!data) {
    return (
      <p className="text-sm text-muted-foreground">
        No project data available.
      </p>
    );
  }

  const projectData = allDashboardData(data);

  return (
    <div className="max-w-5xl mx-auto space-y-6 mt-5">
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
