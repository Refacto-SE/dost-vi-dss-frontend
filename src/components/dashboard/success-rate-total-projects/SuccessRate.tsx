import { Card, CardContent } from "@/components/ui";
import { DashboardData } from "@/types/dashboard";
import { CheckCircle } from "lucide-react";

interface SuccessRateProps {
  successRateVal: DashboardData;
}

export function SuccessRate({ successRateVal }: SuccessRateProps) {
  const { successRate, totalProjects } = successRateVal.statsData;
  const successfulProjects = Math.round(
    (successRate ?? 0 / 100) * totalProjects
  );

  return (
    <div>
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Success Rate</p>
              {successRate !== null ? (
                <>
                  <p className="text-2xl font-bold text-[#0033A0]">
                    {successRate}%
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {successfulProjects} of {totalProjects} projects successful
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
