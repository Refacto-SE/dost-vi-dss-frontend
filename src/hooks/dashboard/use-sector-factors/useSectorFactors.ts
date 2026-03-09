import { DashboardData } from "@/types/dashboard";
import { useMemo } from "react";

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

  const averages: { factor_name: string; score: number }[] = [];
  factorNames.forEach((factor) => {
    let sum = 0;
    let count = 0;
    projects.forEach((proj) => {
      const f = proj.section_factors.find((sf) => sf.factor_name === factor);
      if (f) {
        sum += f.score;
        count++;
      }
    });
    averages.push({
      factor_name: factor,
      score: count > 0 ? sum / count : 0,
    });
  });

  return averages;
}

export function useSectorFactors(rawData: DashboardData[], sector: string) {
  return useMemo(
    () => computeSectorFactors(rawData, sector),
    [rawData, sector]
  );
}
