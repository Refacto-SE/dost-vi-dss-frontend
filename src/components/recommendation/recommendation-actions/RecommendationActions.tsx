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
    <div className="flex justify-center mb-6">
      <div className="tour-actions flex gap-3">
        <Button
          variant="outline"
          onClick={onNavigateToPrediction}
          className="border-primary cursor-pointer text-primary hover:bg-primary/10"
        >
          Back to Predictions
        </Button>
        <Button
          className="bg-primary cursor-pointer hover:bg-primary/90"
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
