import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
} from "@/components/ui";
import {
  getStatusBgColor,
  getStatusColor,
  getStatus,
} from "@/utils/prediction";
import { ProjectProposal } from "@/types/prediction";
import { getProgressColor, StatusIcon } from "@/utils/prediction";

interface PredictionResultsProps {
  selectedProject: ProjectProposal;
}

export function PredictionResults({ selectedProject }: PredictionResultsProps) {
  const progressColor = getProgressColor(
    selectedProject.predicted_success_rate
  );

  return (
    <div className="lg:col-span-2 border-primary/20">
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Prediction Results</CardTitle>
          <CardDescription>
            AI model prediction with confidence metrics
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div
            className={`text-center p-8 rounded-xl border-2 ${getStatusBgColor(selectedProject.predicted_success_rate)}`}
          >
            <div className="mb-6">
              <div className="w-40 h-40 mx-auto relative">
                <div className="absolute inset-0 rounded-full bg-linear-to-br from-primary/20 to-accent/20 blur-xl"></div>
                <svg
                  className="w-40 h-40 transform -rotate-90 relative"
                  viewBox="0 0 36 36"
                >
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9155"
                    fill="none"
                    stroke="#e5e7eb"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9155"
                    fill="none"
                    stroke={progressColor}
                    strokeWidth="2.5"
                    strokeDasharray={`${selectedProject.predicted_success_rate}, 100`}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span
                    className="text-4xl font-bold"
                    style={{ color: progressColor }}
                  >
                    {selectedProject.predicted_success_rate}%
                  </span>
                  <span className="text-xs text-muted-foreground mt-1">
                    Success Rate
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-bold mb-2">
                  Predicted Success Rate
                </h3>
                <Badge
                  className={`text-sm px-4 py-2 ${getStatusColor(selectedProject.predicted_success_rate)} border-2`}
                  variant="outline"
                >
                  <StatusIcon rate={selectedProject.predicted_success_rate} />
                  {getStatus(selectedProject.predicted_success_rate)}
                </Badge>
              </div>

              <div className="pt-4 border-t border-current/20">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">
                    Model Confidence
                  </span>
                  <span className="font-medium text-primary">
                    {selectedProject.confidence}%
                  </span>
                </div>
                <div className="relative">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${selectedProject.confidence}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
