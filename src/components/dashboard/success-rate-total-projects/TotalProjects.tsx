import { Card, CardContent } from "@/components/ui";
import { DashboardData } from "@/types/dashboard";
import { Building2 } from "lucide-react";

interface TotalProjectProps {
  totalProj: DashboardData;
}

export function TotalProjects({ totalProj }: TotalProjectProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <div>
              <p className="text-sm text-muted-foreground">Total Projects</p>
              <p className="text-2xl font-bold">
                {totalProj.statsData.totalProjects}
              </p>
              <p className="text-xs text-[#0033A0]">
                All-time analyzed projects
              </p>
            </div>
          </div>
          <div className="w-12 h-12 bg-[#FCD116]/20 rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6 text-[#FCD116]" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
