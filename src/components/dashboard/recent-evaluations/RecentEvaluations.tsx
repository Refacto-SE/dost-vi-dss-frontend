import { useRouter } from "next/navigation";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { useProjectSelection } from "@/stores";
import { DashboardData, StatusBadgeVariant } from "@/types/dashboard";
import { ClipboardList } from "lucide-react";
import { getStatusBadgeClass } from "@/utils/prediction";
import { getStatusBadgeClass } from "@/utils/prediction";

interface RecentEvalProps {
  evaluationList: DashboardData[];
}

export function RecentEvaluations({ evaluationList }: RecentEvalProps) {
  const router = useRouter();
  const { setSelectedProjectId } = useProjectSelection();

  function handleEvaluationClick(projectId: string) {
    if (!projectId) return;
    setSelectedProjectId(projectId);
    router.push("/prediction");
  }

  function formatDate(date: string | Date) {
    const dbDate = new Date(date);

    const readableDateFormat = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(dbDate);

    return readableDateFormat;
  }

  function formatStr(str: string): string {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  function getStatusConfig(status: string): {
    variant: StatusBadgeVariant;
    className: string;
  } {
    return {
      variant: "outline",
      className: getStatusBadgeClass(status),
    };
    return {
      variant: "outline",
      className: getStatusBadgeClass(status),
    };
  }

  return (
    <div id="dash-recent-evaluations">
      <Card>
        <CardHeader>
          <CardTitle>Recent Evaluations</CardTitle>
          <CardDescription>Latest AI evaluation results</CardDescription>
        </CardHeader>
        <CardContent>
          {evaluationList.length === 0 ? (
            <div className="flex h-[300px] flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 text-slate-600">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
                <ClipboardList className="h-7 w-7 text-[#0033A0]" />
              </div>
              <p className="text-lg font-semibold tracking-tight text-slate-900">
                No Evaluations Available
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Recent project evaluations will appear here.
              </p>
            </div>
          ) : (
            <div className="h-[300px] space-y-4 overflow-y-auto">
              {evaluationList.map((evaluation) => {
                const { variant, className } = getStatusConfig(
                  evaluation.status_label
                );

                return (
                  <div
                    key={evaluation.project_id}
                    className="flex cursor-pointer items-center justify-between gap-2 rounded-lg bg-gray-50 p-3 transition-colors hover:bg-gray-100"
                    onClick={() => handleEvaluationClick(evaluation.project_id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        handleEvaluationClick(evaluation.project_id);
                      }
                    }}
                  >
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-medium">
                        <span className="block break-words whitespace-normal">
                          {formatStr(evaluation.project_title)}
                        </span>
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        <span className="block break-words whitespace-normal">
                          {formatStr(evaluation.proponent_name)}
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(evaluation.evaluated_at)}
                      </p>
                    </div>

                    {/* Score + badge stacked under text on mobile, aligned right on larger screens */}
                    <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
                      {evaluation.success_score && (
                        <span className="text-sm font-medium">
                          {evaluation.success_score}%
                        </span>
                      )}
                      <Badge variant={variant} className={className}>
                        {evaluation.status_label}
                      </Badge>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
