import { DashboardData, SectorIndicatorData } from "@/types/dashboard";
import { useMemo } from "react";

export function computeSectorIndicators(
  rawData: DashboardData[]
): SectorIndicatorData[] {
  if (!Array.isArray(rawData)) return [];

  const grouped: Record<string, DashboardData[]> = {};
  rawData.forEach((proj) => {
    if (!grouped[proj.sector]) grouped[proj.sector] = [];
    grouped[proj.sector].push(proj);
  });

  return Object.entries(grouped).map(([sector, projects]) => {
    const projectCount = projects.length;

    const avgSuccess =
      projectCount > 0
        ? projects.reduce((sum, p) => sum + p.success_score, 0) / projectCount
        : 0;

    let trend = 0;
    if (projectCount > 1) {
      const sorted = [...projects].sort(
        (a, b) =>
          new Date(a.evaluated_at).getTime() -
          new Date(b.evaluated_at).getTime()
      );
      const last = sorted[sorted.length - 1].success_score;
      const prev = sorted[sorted.length - 2].success_score;
      trend = prev !== 0 ? ((last - prev) / prev) * 100 : 0;
    }

    return {
      sector,
      projects: projectCount,
      success: avgSuccess,
      trend,
    };
  });
}

export function useSectorIndicators(
  rawData: DashboardData[]
): SectorIndicatorData[] {
  return useMemo(() => computeSectorIndicators(rawData), [rawData]);
}
