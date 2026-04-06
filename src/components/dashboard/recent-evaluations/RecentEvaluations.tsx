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
    switch (status) {
      case "Likely Successful":
        return {
          variant: "default",
          className: "bg-green-200 text-green-900 hover:bg-green-200",
        };
      case "At Risk":
        return {
          variant: "destructive",
          className: "bg-orange-200 text-orange-900 hover:bg-orange-200",
        };
      case "Moderate Risk":
        return {
          variant: "secondary",
          className: "bg-yellow-200 text-yellow-900 hover:bg-yellow-200",
        };
      case "Needs Revision":
        return {
          variant: "outline",
          className: "bg-red-200 text-red-900 hover:bg-red-200",
        };
      default:
        return {
          variant: "secondary",
          className: "bg-gray-200 text-gray-900 hover:bg-gray-200",
        };
    }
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
            <div className="flex h-[300px] flex-col items-center justify-center text-muted-foreground">
              <ClipboardList className="mb-2 h-15 w-15 text-[#0033A0]" />
              <p className="text-xl font-bold">No Evaluations Available</p>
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
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-medium">
                        <span className="block wrap-break-words whitespace-normal">
                          {formatStr(evaluation.project_title)}
                        </span>
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        <span className="block wrap-break-words whitespace-normal">
                          {formatStr(evaluation.proponent_name)}
                        </span>
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(evaluation.evaluated_at)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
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
