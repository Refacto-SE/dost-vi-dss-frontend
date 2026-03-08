import { DashboardData } from "@/types/dashboard";
import { useMemo } from "react";

export function useSuccessTrendPerMonth(
  rawData: DashboardData[],
  sector: string,
  granularity: "auto" | "monthly" | "quarterly" | "yearly"
) {
  return useMemo(() => {
    const projects =
      sector === "All Sectors"
        ? rawData
        : rawData.filter((p) => p.sector === sector);

    if (projects.length === 0) return { trend: [], resolved: undefined };

    let effectiveGranularity = granularity;
    let resolved: "monthly" | "quarterly" | "yearly" | undefined;

    if (granularity === "auto") {
      const dates = projects.map((p) => new Date(p.evaluated_at).getTime());
      const min = Math.min(...dates);
      const max = Math.max(...dates);
      const spanMonths = (max - min) / (1000 * 60 * 60 * 24 * 30);

      if (spanMonths > 72) {
        effectiveGranularity = "yearly";
        resolved = "yearly";
      } else if (spanMonths > 48) {
        effectiveGranularity = "quarterly";
        resolved = "quarterly";
      } else {
        effectiveGranularity = "monthly";
        resolved = "monthly";
      }
    }

    const grouped: Record<string, DashboardData[]> = {};
    projects.forEach((proj) => {
      const date = new Date(proj.evaluated_at);
      let key = "";
      if (effectiveGranularity === "monthly") {
        key = `${date.getFullYear()}-${date.getMonth() + 1}`;
      } else if (effectiveGranularity === "quarterly") {
        key = `${date.getFullYear()}-Q${Math.floor(date.getMonth() / 3) + 1}`;
      } else {
        key = `${date.getFullYear()}`;
      }
      if (!grouped[key]) grouped[key] = [];
      grouped[key].push(proj);
    });

    const trend = Object.entries(grouped)
      .sort(([a], [b]) => (a > b ? 1 : -1))
      .map(([period, items], idx, arr) => {
        const avg =
          items.reduce((sum, p) => sum + p.success_score, 0) / items.length;
        const prev =
          idx > 0
            ? arr[idx - 1][1].reduce((sum, p) => sum + p.success_score, 0) /
              arr[idx - 1][1].length
            : null;
        const delta = prev !== null ? avg - prev : null;
        const direction =
          delta === null
            ? null
            : delta > 0
              ? "up"
              : delta < 0
                ? "down"
                : "flat";

        return {
          period,
          average: Number(avg.toFixed(2)),
          delta: delta !== null ? Number(delta.toFixed(2)) : null,
          direction,
        };
      });

    return { trend, resolved };
  }, [rawData, sector, granularity]);
}
