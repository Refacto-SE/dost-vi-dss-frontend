import { Card, CardContent } from "@/components/ui";
import { CheckCircle, TrendingUp } from "lucide-react";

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
  trendChange,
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
                  <p className="text-xs flex items-center gap-1">
                    <TrendingUp
                      className={`w-3 h-3 ${trendChange < 0 ? "rotate-180" : ""}`}
                    />
                    {trendChange >= 0 ? "+" : ""}
                    {trendChange.toFixed(2)}% from last period |{" "}
                    {successfulProjects} out of {totalProjects} projects are
                    likely successful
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
