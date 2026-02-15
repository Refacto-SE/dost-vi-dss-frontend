"use client";

import { TopFactorsGraph } from "./top-factors-graph";
import { SuccessRateGraph } from "./success-rate-graph";
import { SuccessRate, TotalProjects } from "./success-rate-total-projects";
import { RecentEvaluations } from "./recent-evaluations";
import { allDashboardData } from "@/types/dashboard";
import { useProjects } from "@/hooks/dashboard/useDashboard";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { AlertCircle, RefreshCcw } from "lucide-react";
import { Alert, AlertDescription, Button } from "@/components/ui";

export function Dashboard() {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useProjects();

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  if (isError) {
    return (
      <div className="max-w-5xl mx-auto mt-5">
        <Alert className="border-destructive/40 bg-destructive/5">
          <AlertCircle className="h-4 w-4 text-destructive" />
          <AlertDescription className="space-y-3">
            <p className="text-destructive font-medium">
              Failed to load dashboard data.
            </p>
            <p className="text-sm text-muted-foreground">
              {error instanceof Error
                ? error.message
                : "Please try again in a few moments."}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isFetching}
              className="gap-2"
            >
              <RefreshCcw className="h-3.5 w-3.5" />
              {isFetching ? "Retrying..." : "Retry"}
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-5xl mx-auto mt-5">
        <Alert>
          <AlertDescription className="text-sm text-muted-foreground">
            No project data available yet.
          </AlertDescription>
        </Alert>
      </div>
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
