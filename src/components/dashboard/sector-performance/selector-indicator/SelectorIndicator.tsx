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
  const sectorBg = `color-mix(in srgb, ${sectorColor} 7%, transparent)`;
  const sectorBorder = `color-mix(in srgb, ${sectorColor} 18%, transparent)`;
  const sectorBadgeBg = `color-mix(in srgb, ${sectorColor} 12%, transparent)`;
  return (
    <div>
      <div
        className="flex items-center gap-3 rounded-xl border px-4 py-3 shadow-sm"
        style={{
          backgroundColor: sectorBg,
          borderColor: sectorBorder,
        }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: sectorBadgeBg }}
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
                    ? " · text-[var(--status-success)]"
                    : " · text-[var(--status-needs-revision)]"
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
