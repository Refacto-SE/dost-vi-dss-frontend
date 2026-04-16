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
    <div id="dash-total-proj" className="h-full w-full">
      <Card className="h-full">
        <CardContent>
          <div className="flex items-center justify-between gap-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                {selectedSector === "All Sectors"
                  ? "Total Projects"
                  : activeSectorLabel}
              </p>
              {totalProjects > 0 ? (
                <>
                  <p className="text-2xl font-bold">{totalProjects}</p>
                  <p className="text-xs text-primary">
                    {selectedSector === "All Sectors"
                      ? `Across ${sectorCount} priority ${sectorCount === 1 ? "sector" : "sectors"}`
                      : `Out of ${overallTotal} total`}
                  </p>
                </>
              ) : (
                <div className="inline-flex items-center gap-2 mt-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                  <Building2 className="h-4 w-4 text-[#F5B800]" />
                  <p className="text-sm font-semibold tracking-tight text-slate-700">
                    No projects yet
                  </p>
                </div>
                </div>
              )}
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#FCD116]/20 ring-1 ring-[#FCD116]/20">
              <Building2 className="h-7 w-7 text-[#F5B800]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
