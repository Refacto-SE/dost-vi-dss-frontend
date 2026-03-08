import { Card, CardContent } from "@/components/ui";
import { Building2 } from "lucide-react";

interface TotalProjectProps {
  selectedSector: string;
  activeSectorLabel: string;
  totalProjects: number;
  sectorCount: number;
  overallTotal: number;
}

export function TotalProjects({
  selectedSector,
  activeSectorLabel,
  totalProjects,
  sectorCount,
  overallTotal,
}: TotalProjectProps) {
  return (
    <div>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                {selectedSector === "All Sectors"
                  ? "Total Projects"
                  : activeSectorLabel}
              </p>
              {totalProjects > 0 ? (
                <>
                  <p className="text-2xl font-bold">{totalProjects}</p>
                  <p className="text-xs text-[#0033A0]">
                    {selectedSector === "All Sectors"
                      ? `Across ${sectorCount} priority sectors`
                      : `Out of ${overallTotal} total`}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-2xl font-bold text-[#0033A0]">
                    No Data Available
                  </p>
                  <p className="text-xs text-muted-foreground">
                    - of - projects
                  </p>
                </>
              )}
            </div>

            <div className="w-12 h-12 bg-[#FCD116]/20 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-[#FCD116]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
