import { List } from "lucide-react";
import { Button } from "@/components/ui";
import { SectorIndicatorData } from "@/types/dashboard";
import { getSectorColor } from "@/utils/dashboard";

export interface SectorIndicatorProps {
  selectedSector: string;
  activeSectorInfo: SectorIndicatorData | null;
  onClearFilter: () => void;
}

export function SelectorIndicator({
  selectedSector,
  activeSectorInfo,
  onClearFilter,
}: SectorIndicatorProps) {
  if (selectedSector === "All Sectors" || !activeSectorInfo) {
    return null;
  }

  const sectorColor = getSectorColor(activeSectorInfo.success);
  return (
    <div>
      <div
        className="flex items-center gap-3 px-4 py-3 rounded-lg border"
        style={{
          backgroundColor: `${sectorColor}08`,
          borderColor: `${sectorColor}30`,
        }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: `${sectorColor}15` }}
        >
          <List className="w-4 h-4" style={{ color: sectorColor }} />
        </div>

        <div className="flex-1">
          <p className="text-sm font-medium" style={{ color: sectorColor }}>
            Showing data for: {selectedSector}
          </p>
          <p className="text-xs text-muted-foreground">
            {activeSectorInfo.projects} projects ·{" "}
            {activeSectorInfo.success.toFixed(2)}% average success rate
            {activeSectorInfo.trend !== 0 && (
              <span
                className={
                  activeSectorInfo.trend > 0
                    ? " · text-green-600"
                    : " · text-destructive"
                }
              >
                {" "}
                · {activeSectorInfo.trend > 0 ? "+" : ""}
                {activeSectorInfo.trend.toFixed(2)}% trend
              </span>
            )}
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={onClearFilter}
          className="text-xs h-7"
        >
          Clear Filter
        </Button>
      </div>
    </div>
  );
}
