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
          "h-20 cursor-pointer border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200",
          selectedStatus === "INPROGRESS"
            ? "ring-2 ring-primary/30"
            : "hover:border-blue-200"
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
              <div className="text-xs text-slate-600 mt-0.5">Ongoing</div>
            </div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-primary/12 ring-1 ring-primary/15">
              <Clock className="w-5 h-5 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card
        className={cn(
          "h-20 cursor-pointer border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200",
          selectedStatus === "GRADUATED"
            ? "ring-2 ring-emerald-500/35"
            : "hover:border-emerald-200"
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
              <div className="text-xs text-slate-600 mt-0.5">Graduated</div>
            </div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-emerald-100 ring-1 ring-emerald-200">
              <Award className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Terminated Card */}
      <Card
        className={cn(
          "h-20 cursor-pointer border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200",
          selectedStatus === "TERMINATED"
            ? "ring-2 ring-amber-400/40"
            : "hover:border-amber-200"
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
              <div className="text-xs text-slate-600 mt-0.5">Terminated</div>
            </div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-amber-100 ring-1 ring-amber-200">
              <XCircle className="w-5 h-5 text-amber-500" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card
        className={cn(
          "h-20 cursor-pointer border border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200",
          selectedStatus === "WITHDRAWN"
            ? "ring-2 ring-destructive/35"
            : "hover:border-red-200"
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
              <div className="text-xs text-slate-600 mt-0.5">Withdrawn</div>
            </div>
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-destructive/12 ring-1 ring-destructive/20">
              <LogOut className="w-5 h-5 text-destructive" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
