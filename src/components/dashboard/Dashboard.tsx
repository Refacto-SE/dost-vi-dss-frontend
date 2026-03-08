"use client";

import { TopFactorsBarGraph } from "./top-factors-graph";
import { SuccessRateGraph } from "./success-rate-graph";
import { RecentEvaluations } from "./recent-evaluations";
import { allDashboardData, DashboardData } from "@/types/dashboard";
import { useProjects } from "@/hooks/dashboard/useDashboard";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { AlertCircle, RefreshCcw } from "lucide-react";
import { Alert, AlertDescription, Button } from "@/components/ui";
import { useState } from "react";
import { FilterBar } from "./filter-bar";
import { SectorPerformance } from "./sector-performance/SectorPerformance";
import { TopStats } from "./success-rate-total-projects/TopStats";
import { SelectorIndicator } from "./sector-performance/selector-indicator";
import { useSuccessTrendPerMonth } from "@/hooks/dashboard/useSuccessTrendPerMonth";
import { useSectorFactors } from "@/hooks/dashboard/useSectoractors";
import { useSectorIndicators } from "@/hooks/dashboard/useSectorIndicators";

function resolveAutoGranularity(
  projects: DashboardData[]
): "monthly" | "quarterly" | "yearly" {
  const dates = projects.map((p) => new Date(p.evaluated_at).getTime());
  const min = Math.min(...dates);
  const max = Math.max(...dates);
  const spanMonths = (max - min) / (1000 * 60 * 60 * 24 * 30);

  if (spanMonths > 60) return "yearly";
  if (spanMonths > 24) return "quarterly";
  return "monthly";
}

export function Dashboard() {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useProjects();

  const [selectedSector, setSelectedSector] = useState("All Sectors");
  const [trendViewOverride, setTrendViewOverride] = useState<
    "auto" | "monthly" | "quarterly" | "yearly"
  >("auto");
  const [sectorSearch, setSectorSearch] = useState("");

  const projectData: DashboardData[] = allDashboardData(data ?? []);
  const sectorIndicators = useSectorIndicators(projectData);

  const activeSectorInfo =
    selectedSector !== "All Sectors"
      ? sectorIndicators.find((s) => s.sector === selectedSector) || null
      : null;

  const { trend } = useSuccessTrendPerMonth(
    projectData,
    selectedSector,
    trendViewOverride
  );
  const sectorFactors = useSectorFactors(projectData, selectedSector);
  const recentProjects = projectData.slice(0, 5);

  const resolved =
    trendViewOverride === "auto"
      ? resolveAutoGranularity(
          selectedSector === "All Sectors"
            ? projectData
            : projectData.filter((p) => p.sector === selectedSector)
        )
      : undefined;

  const granularityOptions = [
    { value: "auto", label: "Auto", detail: resolved },
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "yearly", label: "Yearly" },
  ];

  const filteredTrend = [...trend]
    .sort((a, b) => new Date(a.period).getTime() - new Date(b.period).getTime())
    .map((g) => ({
      monthLabel: g.period,
      rate: Number(g.average.toFixed(2)),
    }));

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

  return (
    <div className="max-w-5xl mx-auto space-y-6 mt-5">
      <FilterBar />
      <div>
        <TopStats
          selectedSector={selectedSector}
          activeSectorInfo={activeSectorInfo}
          projectData={projectData}
        />
      </div>
      <SectorPerformance
        sectors={sectorIndicators}
        selectedSector={selectedSector}
        setSelectedSector={setSelectedSector}
        sectorSearch={sectorSearch}
        setSectorSearch={setSectorSearch}
      />
      <SelectorIndicator
        selectedSector={selectedSector}
        activeSectorInfo={activeSectorInfo}
        onClearFilter={() => setSelectedSector("All Sectors")}
      />
      <SuccessRateGraph
        trendDescription={"Success Rate Trend"}
        granularityOptions={granularityOptions}
        trendViewOverride={trendViewOverride}
        setTrendViewOverride={setTrendViewOverride}
        filteredTrend={filteredTrend}
      />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopFactorsBarGraph
          factorsList={sectorFactors}
          selectedSector={selectedSector}
        />
        <RecentEvaluations evaluationList={recentProjects} />
      </div>
    </div>
  );
}
