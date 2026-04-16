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
import { AlertCircle, RefreshCcw, Database } from "lucide-react";
import {
  Alert,
  AlertDescription,
  Button,
  Card,
  CardContent,
} from "@/components/ui";
import { useMemo, useState } from "react";
import { FilterBar } from "./filter-bar";
import { SectorPerformance } from "./sector-performance/SectorPerformance";
import { TopStats } from "./success-rate-total-projects/TopStats";
import { SelectorIndicator } from "./sector-performance/selector-indicator";
import { useSuccessTrend } from "@/hooks/dashboard/use-success-trend";
import { useSectorFactors } from "@/hooks/dashboard/use-sector-factors";
import { useSectorIndicators } from "@/hooks/dashboard/use-sector-indicators";
import { DashboardTour } from "./dashboard-tour";
import { useOnboardingTour } from "@/hooks/useOnboardingTour";

export function Dashboard() {
  const { shouldShowTour, markPageTourDone } = useOnboardingTour();

  const { data, isLoading, isError, error, refetch, isFetching } =
    useProjects();

  const showDashboardTour = shouldShowTour("dashboard");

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
      <div className="max-w-5xl mx-auto">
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
      <div className="max-w-5xl mx-auto">
        <Card className="border-slate-200/80 bg-white/90 shadow-sm">
          <CardContent className="flex h-56 flex-col items-center justify-center text-center">
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
              <Database className="h-7 w-7 text-[#0033A0]" />
            </div>
            <p className="text-lg font-semibold tracking-tight text-slate-900">
              No Project Data Yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Upload and evaluate projects to populate your dashboard insights.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {showDashboardTour && data && data.length > 0 && (
        <DashboardTour onComplete={() => markPageTourDone("dashboard")} />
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
