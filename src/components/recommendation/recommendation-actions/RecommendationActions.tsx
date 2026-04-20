import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { ProjectProposal } from "@/types/prediction";
import { useIndividualProjectExport } from "@/hooks/export";

interface RecommendationActionsProps {
  onNavigateToPrediction: () => void;
  selectedProject: ProjectProposal;
}

export function RecommendationActions({
  onNavigateToPrediction,
  selectedProject,
}: RecommendationActionsProps) {
  const { exportProjectPdf, isExporting } = useIndividualProjectExport();

  return (
    <div className="flex justify-center mb-6 min-w-0 px-1">
      <div className="tour-actions flex w-full max-w-md flex-col gap-3 sm:max-w-none sm:w-auto sm:flex-row sm:justify-center">
        <Button
          variant="outline"
          onClick={onNavigateToPrediction}
          className="min-h-11 w-full touch-manipulation border-primary cursor-pointer text-primary hover:bg-primary/10 sm:min-h-10 sm:w-auto"
        >
          Back to Predictions
        </Button>
        <Button
          className="min-h-11 w-full touch-manipulation bg-primary cursor-pointer hover:bg-primary/90 sm:min-h-10 sm:w-auto"
          title={
            isExporting ? "Export in progress..." : "Export full result as PDF"
          }
          onClick={() => exportProjectPdf(selectedProject?.id)}
          disabled={isExporting}
        >
          <Download className="w-4 h-4 mr-2" />
          {isExporting ? "Preparing PDF..." : "Export Full Result"}
        </Button>
      </div>
    </div>
  );
}
