import { Card, CardContent } from "@/components/ui";
import { DashboardData } from "@/types/dashboard";
import { TrendingUp, CheckCircle } from "lucide-react";

interface SuccessRateProps {
  successRateVal: DashboardData;
}

export function SuccessRate({ successRateVal }: SuccessRateProps) {
  return (
    <div>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Success Rate</p>
              <p className="text-2xl font-bold text-[#0033A0]">
                {successRateVal.statsData.successRate}%
              </p>
              <p className="text-xs text-muted-foreground">
                {successRateVal.statsData.successRate} of{" "}
                {successRateVal.statsData.totalProjects} projects successful
              </p>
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
