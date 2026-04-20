import { Card, CardContent } from "@/components/ui/card";
import { Clock, Award, XCircle, LogOut } from "lucide-react";
import { ProjectStatus } from "@/types/project-database/project.type";
import { StatusCounts } from "@/hooks/project-database/useProjects";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

interface SummaryCardsProps {
  statusCounts: StatusCounts;
  isLoading?: boolean;
  selectedStatus: ProjectStatus | null;
  onStatusSelect: (status: ProjectStatus) => void;
}

export function SummaryCards({
  statusCounts,
  isLoading,
  selectedStatus,
  onStatusSelect,
}: SummaryCardsProps) {
  const ongoingCount = statusCounts.INPROGRESS;
  const graduatedCount = statusCounts.GRADUATED;
  const terminatedCount = statusCounts.TERMINATED;
  const withdrawnCount = statusCounts.WITHDRAWN;

  return (
    <div
      className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      data-tour="project-database-summary"
    >
      <Card
        className={cn(
          "border-0 shadow-md transition-all duration-200 cursor-pointer h-20",
          selectedStatus === "INPROGRESS"
            ? "ring-2 ring-primary bg-primary/20 scale-105"
            : "bg-primary/10 hover:bg-primary/15"
        )}
        onClick={() => onStatusSelect("INPROGRESS")}
      >
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-primary leading-tight">
                {isLoading ? (
                  <Skeleton className="h-7 w-8 rounded-md bg-primary/20" />
                ) : (
                  ongoingCount
                )}
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Ongoing</div>
            </div>
            <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <Clock className="w-5 h-5 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card
        className={cn(
          "border-0 shadow-md transition-all duration-200 cursor-pointer h-20",
          selectedStatus === "GRADUATED"
            ? "ring-2 ring-emerald-600 bg-emerald-100 scale-105"
            : "bg-emerald-50 hover:bg-emerald-100/50"
        )}
        onClick={() => onStatusSelect("GRADUATED")}
      >
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-emerald-600 leading-tight">
                {isLoading ? (
                  <Skeleton className="h-7 w-8 rounded-md bg-emerald-100" />
                ) : (
                  graduatedCount
                )}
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
      <Card
        className={cn(
          "border-0 shadow-md transition-all duration-200 cursor-pointer h-20",
          selectedStatus === "TERMINATED"
            ? "ring-2 ring-amber-500 bg-amber-100 scale-105"
            : "bg-amber-50 hover:bg-amber-100/50"
        )}
        onClick={() => onStatusSelect("TERMINATED")}
      >
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-amber-500 leading-tight">
                {isLoading ? (
                  <Skeleton className="h-7 w-8 rounded-md bg-amber-100" />
                ) : (
                  terminatedCount
                )}
              </div>
              <div className="text-xs text-gray-600 mt-0.5">Terminated</div>
            </div>
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
              <XCircle className="w-5 h-5 text-amber-500" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card
        className={cn(
          "border-0 shadow-md transition-all duration-200 cursor-pointer h-20",
          selectedStatus === "WITHDRAWN"
            ? "ring-2 ring-destructive bg-destructive/20 scale-105"
            : "bg-destructive/10 hover:bg-destructive/15"
        )}
        onClick={() => onStatusSelect("WITHDRAWN")}
      >
        <CardContent className="p-3 h-full">
          <div className="flex items-center justify-between h-full">
            <div>
              <div className="text-3xl font-bold text-destructive leading-tight">
                {isLoading ? (
                  <Skeleton className="h-7 w-8 rounded-md bg-destructive/20" />
                ) : (
                  withdrawnCount
                )}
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
