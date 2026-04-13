import { SuccessRate, TotalProjects } from ".";
import { DashboardData, SectorIndicatorData } from "@/types/dashboard";

interface TopStatsProps {
  selectedSector: string;
  activeSectorInfo: SectorIndicatorData | null;
  projectData: DashboardData[];
  sector: SectorIndicatorData[];
}

export function TopStats({
  selectedSector,
  activeSectorInfo,
  projectData,
  sector,
}: TopStatsProps) {
  const sectorProjects =
    selectedSector === "All Sectors"
      ? projectData
      : projectData.filter((p) => p.sector === selectedSector);

  const totalProjects = sectorProjects.length;
  const overallTotal = projectData.length;

  const successfulStatuses = ["likely successful", "Likely Successful"];
  const successfulProjects = sectorProjects.filter((p) =>
    successfulStatuses.includes(p.status_label)
  ).length;

  const avgSuccessRate =
    totalProjects > 0
      ? sectorProjects.reduce((sum, p) => sum + p.success_score, 0) /
        totalProjects
      : null;

  const trendChange = activeSectorInfo ? activeSectorInfo.trend : 0;

  const sectorCount = sector.length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SuccessRate
        selectedSector={selectedSector}
        activeSectorLabel={
          activeSectorInfo ? activeSectorInfo.sector : "All Sectors"
        }
        avgSuccessRate={avgSuccessRate}
        totalProjects={totalProjects}
        successfulProjects={successfulProjects}
        trendChange={trendChange}
      />
      <TotalProjects
        selectedSector={selectedSector}
        activeSectorLabel={
          activeSectorInfo ? activeSectorInfo.sector : "All Sectors"
        }
        totalProjects={totalProjects}
        sectorCount={sectorCount}
        overallTotal={overallTotal}
      />
    </div>
  );
}
