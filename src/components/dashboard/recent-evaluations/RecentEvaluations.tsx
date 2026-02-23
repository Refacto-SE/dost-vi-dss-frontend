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
import { DashboardData } from "@/types/dashboard";
import { ClipboardList } from "lucide-react";

interface RecentEvalProps {
  evaluationList: DashboardData;
}

export function RecentEvaluations({ evaluationList }: RecentEvalProps) {
  const router = useRouter();
  const { setSelectedProjectId } = useProjectSelection();

  function handleEvaluationClick(projectId: string) {
    if (!projectId) return;
    setSelectedProjectId(projectId);
    router.push("/prediction");
  }

  function FormatDate(date: string | Date) {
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

  function FormatStr(str: string): string {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Evaluations</CardTitle>
          <CardDescription>Latest AI evaluation results</CardDescription>
        </CardHeader>
        <CardContent>
          {evaluationList.evaluation.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[300px] text-muted-foreground">
              <ClipboardList className="w-15 h-15 mb-2 text-[#0033A0]" />
              <p className="text-xl font-bold">No Evaluations Available</p>
            </div>
          ) : (
            <div className="space-y-4 h-[300px] overflow-y-auto">
              {evaluationList.evaluation.map((evaluation) => (
                <div
                  key={evaluation.id || evaluation.project_id}
                  className="flex items-center justify-between p-3 gap-2 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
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
                    <h4 className="font-medium text-sm">
                      <span className="wrap-break-word whitespace-normal block">
                        {FormatStr(evaluation.title)}
                      </span>
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      <span className="wrap-break-word whitespace-normal block">
                        {FormatStr(evaluation.proponent)}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {FormatDate(evaluation.evaluation_date)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {evaluation.overall_success_score && (
                      <span className="text-sm font-medium">
                        {evaluation.overall_success_score}%
                      </span>
                    )}
                    <Badge
                      variant={
                        evaluation.status === "Successful"
                          ? "default"
                          : evaluation.status === "At Risk"
                            ? "destructive"
                            : "secondary"
                      }
                      className={
                        evaluation.status === "Successful"
                          ? "bg-green-100 text-green-700 hover:bg-green-100"
                          : evaluation.status === "At Risk"
                            ? "bg-red-100 text-red-700 hover:bg-red-100"
                            : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                      }
                    >
                      {evaluation.status === "Successful"
                        ? "Successful"
                        : evaluation.status === "At Risk"
                          ? "At Risk"
                          : "Pending"}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
