"use client";

import { TopFactorsBarGraph } from "./top-factors-graph";
import { SuccessRateGraph } from "./success-rate-graph";
import { RecentEvaluations } from "./recent-evaluations";
import {
  allDashboardData,
  DashboardData,
  SectorIndicatorData,
} from "@/types/dashboard";
import { useProjects } from "@/hooks/dashboard/useDashboard";
import { DashboardSkeleton } from "./DashboardSkeleton";
import { AlertCircle, RefreshCcw } from "lucide-react";
import { Alert, AlertDescription, Button } from "@/components/ui";
import { useMemo, useState } from "react";
import { FilterBar } from "./filter-bar";
import { SectorPerformance } from "./sector-performance/SectorPerformance";
import { TopStats } from "./success-rate-total-projects/TopStats";
import { SelectorIndicator } from "./sector-performance/selector-indicator";
import { useSuccessTrend } from "@/hooks/dashboard/use-success-trend";
import { useSectorFactors } from "@/hooks/dashboard/use-sector-factors";
import { useSectorIndicators } from "@/hooks/dashboard/use-sector-indicators";
import { DASHBOARD_TOUR_STORAGE_KEY, DashboardTour } from "./dashboard-tour";
import React from "react";

export function Dashboard() {
  const [showUploadTour, setShowUploadTour] = React.useState(false);

  React.useEffect(() => {
    const completed =
      localStorage.getItem(DASHBOARD_TOUR_STORAGE_KEY) === "true";
    if (!completed) setShowUploadTour(true);
  }, []);

  const { data, isLoading, isError, error, refetch, isFetching } =
    useProjects();

  const [selectedSector, setSelectedSector] = useState("All Sectors");
  const [trendViewOverride, setTrendViewOverride] = useState<
    "auto" | "monthly" | "quarterly" | "yearly"
  >("auto");
  const [sectorSearch, setSectorSearch] = useState("");
  const [activeRange, setActiveRange] = useState("all");
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});

  const projectData: DashboardData[] = useMemo(
    () => allDashboardData(data ?? []),
    [data]
  );

  const filteredProjectData = useMemo(() => {
    if (!dateRange.from || !dateRange.to) return projectData;

    const from = new Date(dateRange.from);
    const to = new Date(dateRange.to);
    to.setHours(23, 59, 59, 999);

    return projectData.filter((p) => {
      const d = new Date(p.evaluated_at);
      return d >= from && d <= to;
    });
  }, [projectData, dateRange]);

  const { trend, resolved } = useSuccessTrend(
    filteredProjectData,
    selectedSector,
    trendViewOverride
  );

  const latestTrend = trend.length > 0 ? trend[trend.length - 1] : null;
  const allSectorsIndicator: SectorIndicatorData | null = latestTrend
    ? {
        sector: "All Sectors",
        projects: filteredProjectData.length,
        success: latestTrend.average,
        trend: latestTrend.delta ?? 0,
      }
    : null;

  const sectorIndicators = useSectorIndicators(filteredProjectData);
  const activeSectorInfo =
    selectedSector !== "All Sectors"
      ? sectorIndicators.find((s) => s.sector === selectedSector) || null
      : allSectorsIndicator;

  const sectorFactors = useSectorFactors(filteredProjectData, selectedSector);
  const recentProjects = [...filteredProjectData]
    .sort(
      (a, b) =>
        new Date(b.evaluated_at).getTime() - new Date(a.evaluated_at).getTime()
    )
    .slice(0, 5);

  const { trend, resolved } = useSuccessTrendPerMonth(
    filteredProjectData,
    selectedSector,
    trendViewOverride
  );

  const granularityOptions = [
    { value: "auto", label: "Auto", detail: resolved },
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "yearly", label: "Yearly" },
  ];

  const filteredTrend = trend.map((g) => ({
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
      {showUploadTour && data && data.length > 0 && (
        <DashboardTour
          storageKey={DASHBOARD_TOUR_STORAGE_KEY}
          onComplete={() => setShowUploadTour(false)}
        />
      )}

      <FilterBar
        activeRange={activeRange}
        setActiveRange={setActiveRange}
        dateRange={dateRange}
        setDateRange={setDateRange}
      />
      <div>
        <TopStats
          selectedSector={selectedSector}
          activeSectorInfo={activeSectorInfo}
          projectData={filteredProjectData}
          sector={sectorIndicators}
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
