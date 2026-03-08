import { Card, CardContent } from "@/components/ui";
import { CheckCircle, TrendingUp } from "lucide-react";

interface SuccessRateProps {
  selectedSector: string;
  activeSectorLabel: string;
  avgSuccessRate: number | null;
  totalProjects: number;
  trendChange: number;
}

export function SuccessRate({
  selectedSector,
  activeSectorLabel,
  avgSuccessRate,
  totalProjects,
  trendChange,
}: SuccessRateProps) {
  return (
    <div>
      <Card>
        <CardContent className="p-4">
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
                    {avgSuccessRate}%
                  </p>
                  <p
                    className={`text-xs flex items-center gap-1 ${
                      trendChange >= 0 ? "text-green-600" : "text-[#CE1126]"
                    }`}
                  >
                    <TrendingUp
                      className={`w-3 h-3 ${trendChange < 0 ? "rotate-180" : ""}`}
                    />
                    {trendChange >= 0 ? "+" : ""}
                    {trendChange}% from last month
                  </p>
                </>
              ) : (
                <>
                  <p className="text-2xl font-bold text-[#0033A0]">
                    No Data Available
                  </p>
                  <p className="text-xs text-muted-foreground">
                    - of - projects successful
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
