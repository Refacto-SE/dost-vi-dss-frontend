export function ComputeSectorStats(
  selectedSector: string,
  sectorPerformance: { sector: string; projects: number; success: number }[]
) {
  const activeSectors =
    selectedSector === "All Sectors"
      ? sectorPerformance
      : sectorPerformance.filter((s) => s.sector === selectedSector);

  const totalProjects = activeSectors.reduce((sum, s) => sum + s.projects, 0);

  const avgSuccessRate =
    totalProjects > 0
      ? (
          activeSectors.reduce((sum, s) => sum + s.success * s.projects, 0) /
          totalProjects
        ).toFixed(1)
      : "0.0";

  return { activeSectors, totalProjects, avgSuccessRate };
}

export function ComputeTrendChange(
  selectedSector: string,
  fullTrendData: Record<string, { rate: number }[]>
) {
  const currentTrend =
    fullTrendData[selectedSector] || fullTrendData["All Sectors"];
  return currentTrend.length >= 2
    ? currentTrend[currentTrend.length - 1].rate -
        currentTrend[currentTrend.length - 2].rate
    : 0;
}

export function FilterTrendByDate(
  selectedSector: string,
  fullTrendData: Record<string, { date: Date; rate: number; month: string }[]>,
  dateRange: { from?: Date; to?: Date }
) {
  const rawData = fullTrendData[selectedSector] || fullTrendData["All Sectors"];
  if (dateRange.from && dateRange.to) {
    return rawData.filter(
      (d) => d.date >= dateRange.from! && d.date <= dateRange.to!
    );
  }
  return rawData;
}

export function DetectGranularity(
  dateFilteredData: { date: Date; rate: number; month: string }[]
): "monthly" | "quarterly" | "yearly" {
  return dateFilteredData.length > 60
    ? "yearly"
    : dateFilteredData.length > 36
      ? "quarterly"
      : "monthly";
}

export function BuildGranularityOptions(
  dateFilteredData: { date: Date; rate: number; month: string }[],
  autoGranularity: "monthly" | "quarterly" | "yearly"
) {
  return [
    {
      value: "auto",
      label: "Auto",
      detail:
        autoGranularity.charAt(0).toUpperCase() + autoGranularity.slice(1),
    },
    ...(dateFilteredData.length >= 1
      ? [{ value: "monthly" as const, label: "Monthly" }]
      : []),
    ...(dateFilteredData.length >= 3
      ? [{ value: "quarterly" as const, label: "Quarterly" }]
      : []),
    ...(dateFilteredData.length >= 12
      ? [{ value: "yearly" as const, label: "Yearly" }]
      : []),
  ];
}

export function AggregateTrend(
  activeGranularity: "monthly" | "quarterly" | "yearly",
  dateFilteredData: { date: Date; rate: number; month: string }[]
) {
  if (activeGranularity === "monthly") {
    return dateFilteredData.map((d) => ({ month: d.month, rate: d.rate }));
  }

  if (activeGranularity === "quarterly") {
    const map = new Map<string, { sum: number; count: number }>();
    dateFilteredData.forEach((d) => {
      const q = Math.ceil((d.date.getMonth() + 1) / 3);
      const key = `Q${q} ${d.date.getFullYear()}`;
      const existing = map.get(key);
      if (existing) {
        existing.sum += d.rate;
        existing.count += 1;
      } else {
        map.set(key, { sum: d.rate, count: 1 });
      }
    });
    return Array.from(map.entries()).map(([label, { sum, count }]) => ({
      month: label,
      rate: Math.round(sum / count),
    }));
  }

  const map = new Map<string, { sum: number; count: number }>();
  dateFilteredData.forEach((d) => {
    const key = `${d.date.getFullYear()}`;
    const existing = map.get(key);
    if (existing) {
      existing.sum += d.rate;
      existing.count += 1;
    } else {
      map.set(key, { sum: d.rate, count: 1 });
    }
  });
  return Array.from(map.entries()).map(([label, { sum, count }]) => ({
    month: label,
    rate: Math.round(sum / count),
  }));
}

export function BuildTrendDescription(
  selectedSector: string,
  dateRange: { from?: Date; to?: Date },
  activeGranularity: "monthly" | "quarterly" | "yearly",
  format: (date: Date, fmt: string) => string
) {
  const granularityLabel =
    activeGranularity.charAt(0).toUpperCase() + activeGranularity.slice(1);
  const sectorLabel =
    selectedSector === "All Sectors" ? "" : ` for ${selectedSector}`;
  const periodLabel =
    !dateRange.from || !dateRange.to
      ? "all time"
      : `${format(dateRange.from, "MMM yyyy")} – ${format(
          dateRange.to,
          "MMM yyyy"
        )}`;
  return `${granularityLabel} success rate${sectorLabel} (${periodLabel})`;
}

export function GetActiveSectorInfo(
  selectedSector: string,
  sectorPerformance: { sector: string; projects: number; success: number }[]
) {
  return selectedSector !== "All Sectors"
    ? sectorPerformance.find((s) => s.sector === selectedSector)
    : null;
}

export function SortSectors(
  sectorPerformance: { sector: string; success: number }[]
) {
  return [...sectorPerformance].sort((a, b) => b.success - a.success);
}

export function FilterSectors(
  sortedSectors: { sector: string; shortName: string }[],
  sectorSearch: string
) {
  return sortedSectors.filter(
    (s) =>
      s.sector.toLowerCase().includes(sectorSearch.toLowerCase()) ||
      s.shortName.toLowerCase().includes(sectorSearch.toLowerCase())
  );
}
