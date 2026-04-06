import { DashboardData } from "@/types/dashboard";
import { useMemo } from "react";
import { SUCCESS_LABEL_RANK, type SuccessLabel } from "@/utils/classification";

export interface SectorFactorAnalytics {
  factor_name: string;
  dominant_label: SuccessLabel;
  weighted_index: number;
  high_count: number;
  medium_count: number;
  low_count: number;
  total_count: number;
  high_pct: number;
  medium_pct: number;
  low_pct: number;
}

export function computeSectorFactors(rawData: DashboardData[], sector: string) {
  const projects =
    sector === "All Sectors"
      ? rawData
      : rawData.filter((p) => p.sector === sector);

  if (projects.length === 0) return [];

  const factorNames = new Set<string>();
  projects.forEach((proj) => {
    proj.section_factors.forEach((f) => factorNames.add(f.factor_name));
  });

  const analytics: SectorFactorAnalytics[] = [];

  factorNames.forEach((factor) => {
    const labelCounts: Record<SuccessLabel, number> = {
      High: 0,
      Medium: 0,
      Low: 0,
    };

    projects.forEach((proj) => {
      const f = proj.section_factors.find((sf) => sf.factor_name === factor);
      if (f) {
        labelCounts[f.success_label] += 1;
      }
    });

    const total_count = labelCounts.High + labelCounts.Medium + labelCounts.Low;
    if (total_count === 0) return;

    const weightedTotal =
      labelCounts.High * SUCCESS_LABEL_RANK.High +
      labelCounts.Medium * SUCCESS_LABEL_RANK.Medium +
      labelCounts.Low * SUCCESS_LABEL_RANK.Low;

    const dominant_label = (
      Object.entries(labelCounts) as Array<[SuccessLabel, number]>
    ).sort((left, right) => {
      if (right[1] !== left[1]) return right[1] - left[1];
      return SUCCESS_LABEL_RANK[right[0]] - SUCCESS_LABEL_RANK[left[0]];
    })[0]?.[0];

    analytics.push({
      factor_name: factor,
      dominant_label: dominant_label ?? "Low",
      weighted_index: weightedTotal / total_count,
      high_count: labelCounts.High,
      medium_count: labelCounts.Medium,
      low_count: labelCounts.Low,
      total_count,
      high_pct: (labelCounts.High / total_count) * 100,
      medium_pct: (labelCounts.Medium / total_count) * 100,
      low_pct: (labelCounts.Low / total_count) * 100,
    });
  });

  return analytics.sort((left, right) => {
    if (right.weighted_index !== left.weighted_index) {
      return right.weighted_index - left.weighted_index;
    }

    if (right.high_pct !== left.high_pct) {
      return right.high_pct - left.high_pct;
    }

    return left.factor_name.localeCompare(right.factor_name);
  });
}

export function useSectorFactors(rawData: DashboardData[], sector: string) {
  return useMemo(
    () => computeSectorFactors(rawData, sector),
    [rawData, sector]
  );
}
