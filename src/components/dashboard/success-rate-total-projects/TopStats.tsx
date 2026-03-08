import { SuccessRate, TotalProjects } from ".";
import { DashboardData, SectorIndicatorData } from "@/types/dashboard";

interface TopStatsProps {
  selectedSector: string;
  activeSectorInfo: SectorIndicatorData | null;
  projectData: DashboardData[];
}

export function TopStats({
  selectedSector,
  activeSectorInfo,
  projectData,
}: TopStatsProps) {
  const totalProjects = projectData.length;
  const sectorCount =
    selectedSector === "All Sectors"
      ? projectData.length
      : projectData.filter((p) => p.sector === selectedSector).length;

  const overallTotal = projectData.length;

  const avgSuccessRate =
    projectData.length > 0
      ? projectData.reduce((sum, p) => sum + p.success_score, 0) /
        projectData.length
      : null;

  const trendChange = activeSectorInfo ? activeSectorInfo.trend : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <SuccessRate
        selectedSector={selectedSector}
        activeSectorLabel={
          activeSectorInfo ? activeSectorInfo.sector : "All Sectors"
        }
        avgSuccessRate={avgSuccessRate}
        totalProjects={totalProjects}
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
