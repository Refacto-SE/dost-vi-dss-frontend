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
    <div id="dash-success-rate">
      <Card>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                {selectedSector === "All Sectors"
                  ? "Overall Success Rate"
                  : activeSectorLabel}
              </p>

              {avgSuccessRate !== null && totalProjects > 0 ? (
                <>
                  <p className="text-2xl font-bold text-[#0033A0]">
                    {avgSuccessRate.toFixed(2)}%
                  </p>
                  <p className="text-xs flex items-center gap-1 whitespace-nowrap">
                    {successfulProjects} out of {totalProjects}{" "}
                    {totalProjects <= 1 ? "project" : "projects"}{" "}
                    {successfulProjects <= 1 ? "is" : "are"}{" "}
                    <span className="text-green-600 font-semibold">
                      likely successful
                    </span>
                  </p>
                </>
              ) : (
                <>
                  <p className="text-xl font-bold text-[#0033A0]">
                    No Data Available
                  </p>
                </>
              )}
            </div>

            <div className="w-12 h-12 bg-[#0033A0]/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-[#0033A0]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
