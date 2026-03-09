import { DashboardData } from "@/types/dashboard";
import { useMemo } from "react";

type TrendDirection = "up" | "down" | "flat" | null;

export function computeSuccessTrendPerMonth(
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
  resolved: "daily" | "monthly" | "quarterly" | "yearly" | undefined;
} {
  const projects =
    sector === "All Sectors"
      ? rawData
      : rawData.filter((p) => p.sector === sector);

  if (projects.length === 0) return { trend: [], resolved: undefined };

  let effectiveGranularity = granularity;
  let resolved: "daily" | "monthly" | "quarterly" | "yearly" | undefined;

  if (granularity === "auto") {
    const dates = projects.map((p) => new Date(p.evaluated_at).getTime());
    const min = Math.min(...dates);
    const max = Math.max(...dates);
    const spanDays = (max - min) / (1000 * 60 * 60 * 24);
    const spanMonths = spanDays / 30;

    if (spanMonths > 72) {
      effectiveGranularity = "yearly";
      resolved = "yearly";
    } else if (spanMonths > 48) {
      effectiveGranularity = "quarterly";
      resolved = "quarterly";
    } else if (spanMonths > 1) {
      effectiveGranularity = "monthly";
      resolved = "monthly";
    } else {
      effectiveGranularity = "daily";
      resolved = "daily";
    }
  }

  const grouped: Record<string, DashboardData[]> = {};
  projects.forEach((proj) => {
    const date = new Date(proj.evaluated_at);
    let key = "";
    if (effectiveGranularity === "daily") {
      key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        "0"
      )}-${String(date.getDate()).padStart(2, "0")}`;
    } else if (effectiveGranularity === "monthly") {
      key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
        2,
        "0"
      )}`;
    } else if (effectiveGranularity === "quarterly") {
      key = `${date.getFullYear()}-Q${Math.floor(date.getMonth() / 3) + 1}`;
    } else {
      key = `${date.getFullYear()}`;
    }
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(proj);
  });

  const trend = Object.entries(grouped)
    .sort(([a], [b]) => {
      const parseKey = (key: string) => {
        if (effectiveGranularity === "daily") {
          const [y, m, d] = key.split("-");
          return new Date(Number(y), Number(m) - 1, Number(d)).getTime();
        }
        if (effectiveGranularity === "monthly") {
          const [y, m] = key.split("-");
          return new Date(Number(y), Number(m) - 1).getTime();
        }
        if (effectiveGranularity === "quarterly") {
          const [y, q] = key.split("-Q");
          return new Date(Number(y), (Number(q) - 1) * 3).getTime();
        }
        return new Date(Number(key), 0).getTime();
      };
      return parseKey(a) - parseKey(b);
    })
    .map(([period, items], idx, arr) => {
      const avg =
        items.reduce((sum, p) => sum + p.success_score, 0) / items.length;
      const prev =
        idx > 0
          ? arr[idx - 1][1].reduce((sum, p) => sum + p.success_score, 0) /
            arr[idx - 1][1].length
          : null;
      const delta = prev !== null ? avg - prev : null;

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

export function useSuccessTrendPerMonth(
  rawData: DashboardData[],
  sector: string,
  granularity: "auto" | "daily" | "monthly" | "quarterly" | "yearly"
) {
  return useMemo(
    () => computeSuccessTrendPerMonth(rawData, sector, granularity),
    [rawData, sector, granularity]
  );
}
