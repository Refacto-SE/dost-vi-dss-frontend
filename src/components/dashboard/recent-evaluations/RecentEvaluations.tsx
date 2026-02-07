import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { recentEvaluations } from "@/data/mockDataDashboard";

export function RecentEvaluations() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Recent Evaluations</CardTitle>
          <CardDescription>Latest AI evaluation results</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentEvaluations.map((evaluation) => (
              <div
                key={evaluation.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-sm">{evaluation.title}</h4>
                  <p className="text-xs text-muted-foreground">
                    {evaluation.company}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {evaluation.date}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {evaluation.score && (
                    <span className="text-sm font-medium">
                      {evaluation.score}%
                    </span>
                  )}
                  <Badge
                    variant={
                      evaluation.status === "successful"
                        ? "default"
                        : evaluation.status === "at-risk"
                          ? "destructive"
                          : "secondary"
                    }
                    className={
                      evaluation.status === "successful"
                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                        : evaluation.status === "at-risk"
                          ? "bg-red-100 text-red-700 hover:bg-red-100"
                          : "bg-yellow-100 text-yellow-700 hover:bg-yellow-100"
                    }
                  >
                    {evaluation.status === "successful"
                      ? "Successful"
                      : evaluation.status === "at-risk"
                        ? "At Risk"
                        : "Pending"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
