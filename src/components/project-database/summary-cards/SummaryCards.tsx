import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, Award, XCircle, LogOut } from "lucide-react";
import { ProjectListItem } from "@/types/project-database";
import { CountValue } from "@/utils/project-database/projectDatabaseHelper";

interface SummaryCardsProps {
  projects: ProjectListItem[];
  isCountLoading?: boolean;
}

export function SummaryCards({
  projects,
  isCountLoading = false,
}: SummaryCardsProps) {
  const ongoingCount = projects.filter((p) => p.status === "INPROGRESS").length;
  const graduatedCount = projects.filter(
    (p) => p.status === "GRADUATED"
  ).length;
  const terminatedCount = projects.filter(
    (p) => p.status === "TERMINATED"
  ).length;
  const withdrawnCount = projects.filter(
    (p) => p.status === "WITHDRAWN"
  ).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
      <Card className="border-0 shadow-md bg-primary/10 h-20">
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-primary leading-tight">
                <CountValue
                  value={ongoingCount}
                  isLoading={isCountLoading}
                  skeletonClassName="bg-primary/30"
                />
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Ongoing</div>
            </div>
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md bg-emerald-50 h-20">
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-emerald-600 leading-tight">
                <CountValue
                  value={graduatedCount}
                  isLoading={isCountLoading}
                  skeletonClassName="bg-emerald-600/20"
                />
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Graduated</div>
            </div>
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Terminated Card */}
      <Card className="border-0 shadow-md bg-amber-50 h-20">
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-amber-500 leading-tight">
                <CountValue
                  value={terminatedCount}
                  isLoading={isCountLoading}
                  skeletonClassName="bg-amber-500/20"
                />
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Terminated</div>
            </div>
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
              <XCircle className="w-5 h-5 text-amber-500" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md bg-destructive/10 h-20">
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-destructive leading-tight">
                <CountValue
                  value={withdrawnCount}
                  isLoading={isCountLoading}
                  skeletonClassName="bg-destructive/30"
                />
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Withdrawn</div>
            </div>
            <div className="w-10 h-10 bg-destructive/20 rounded-full flex items-center justify-center shrink-0">
              <LogOut className="w-5 h-5 text-destructive" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
