import { Card, CardContent } from "@/components/ui";
import { CheckCircle } from "lucide-react";

interface SuccessRateProps {
  selectedSector: string;
  activeSectorLabel: string;
  avgSuccessRate: number | null;
  totalProjects: number;
  successfulProjects: number;
  trendChange: number;
}

export function SuccessRate({
  selectedSector,
  activeSectorLabel,
  avgSuccessRate,
  totalProjects,
  successfulProjects,
}: SuccessRateProps) {
  return (
    <div id="dash-success-rate" className="h-full w-full">
      <Card className="h-full">
        <CardContent>
          <div className="flex items-center justify-between gap-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-muted-foreground">
                {selectedSector === "All Sectors"
                  ? "Overall Success Rate"
                  : activeSectorLabel}
              </p>

              {avgSuccessRate !== null && totalProjects > 0 ? (
                <>
                  <p className="text-2xl font-bold text-primary">
                    {avgSuccessRate.toFixed(2)}%
                  </p>
                  <p className="text-xs flex flex-wrap items-center gap-1 whitespace-normal">
                    {successfulProjects} out of {totalProjects}{" "}
                    {totalProjects <= 1 ? "project" : "projects"}{" "}
                    {successfulProjects <= 1 ? "is" : "are"}{" "}
                    <span className="text-green-600 font-semibold">
                      likely successful
                    </span>
                  </p>
                </>
              ) : (
                <div className="inline-flex mt-2 items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2">
                  <CheckCircle className="h-4 w-4 text-[#0033A0]" />
                  <p className="text-sm font-semibold tracking-tight text-slate-700">
                    No success data yet
                  </p>
                </div>
                </div>
              )}
            </div>

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0033A0]/10 ring-1 ring-[#0033A0]/10">
              <CheckCircle className="h-7 w-7 text-[#0033A0]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
