import { DashboardData } from "@/types/dashboard";
import { useMemo } from "react";

type TrendDirection = "up" | "down" | "flat" | null;

function resolveGranularity(
  rawData: DashboardData[]
): "daily" | "monthly" | "quarterly" | "yearly" {
  const dates = rawData.map((p) => new Date(p.evaluated_at).getTime());
  const min = Math.min(...dates);
  const max = Math.max(...dates);
  const spanDays = (max - min) / (1000 * 60 * 60 * 24);
  const spanYears = spanDays / 365;

  if (spanDays < 30) return "daily";
  if (spanYears >= 6) return "yearly";
  if (spanYears >= 4) return "quarterly";
  return "monthly";
}

export function computeSuccessTrend(
  rawData: DashboardData[],
  sector: string,
  granularity: "auto" | "daily" | "monthly" | "quarterly" | "yearly"
): {
  trend: {
    period: string;
    average: number;
    delta: number | null;
    direction: TrendDirection;
  }[];
  resolved: "daily" | "monthly" | "quarterly" | "yearly";
} {
  const projects =
    sector === "All Sectors"
      ? rawData
      : rawData.filter((p) => p.sector === sector);

  if (projects.length === 0)
    return {
      trend: [],
      resolved: granularity === "auto" ? "monthly" : granularity,
    };

  const resolved =
    granularity === "auto" ? resolveGranularity(projects) : granularity;

  // Group by resolved granularity
  const grouped: Record<string, DashboardData[]> = {};
  projects.forEach((proj) => {
    const date = new Date(proj.evaluated_at);
    let key = "";
    switch (resolved) {
      case "daily":
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
        break;
      case "monthly":
        key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        break;
      case "quarterly":
        key = `${date.getFullYear()}-Q${Math.floor(date.getMonth() / 3) + 1}`;
        break;
      case "yearly":
        key = `${date.getFullYear()}`;
        break;
    }
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(proj);
  });

  // Sort by time
  const sorted = Object.entries(grouped).sort(([a], [b]) => {
    const parseKey = (key: string) => {
      if (resolved === "daily") {
        const [y, m, d] = key.split("-");
        return new Date(Number(y), Number(m) - 1, Number(d)).getTime();
      }
      if (resolved === "monthly") {
        const [y, m] = key.split("-");
        return new Date(Number(y), Number(m) - 1).getTime();
      }
      if (resolved === "quarterly") {
        const [y, q] = key.split("-Q");
        return new Date(Number(y), (Number(q) - 1) * 3).getTime();
      }
      return new Date(Number(key), 0).getTime();
    };
    return parseKey(a) - parseKey(b);
  });

  // Compute averages and deltas
  const trend = sorted.map(([period, items], idx, arr) => {
    const avg =
      items.reduce((sum, p) => sum + p.success_score, 0) / items.length;
    const prevAvg =
      idx > 0
        ? arr[idx - 1][1].reduce((sum, p) => sum + p.success_score, 0) /
          arr[idx - 1][1].length
        : null;

    // Formula for relative trend (percentage based)
    const delta =
      prevAvg && prevAvg !== 0 ? ((avg - prevAvg) / prevAvg) * 100 : null;

    let direction: TrendDirection = null;
    if (delta !== null) {
      if (delta > 0) direction = "up";
      else if (delta < 0) direction = "down";
      else direction = "flat";
    }

    return {
      period,
      average: Number(avg.toFixed(2)),
      delta: delta !== null ? Number(delta.toFixed(2)) : null,
      direction,
    };
  });

  return { trend, resolved };
}

export function useSuccessTrend(
  rawData: DashboardData[],
  sector: string,
  granularity: "auto" | "daily" | "monthly" | "quarterly" | "yearly"
) {
  return useMemo(
    () => computeSuccessTrend(rawData, sector, granularity),
    [rawData, sector, granularity]
  );
}
