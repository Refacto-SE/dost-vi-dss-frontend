import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { ProjectProposal } from "@/types/prediction";
import { useIndividualProjectExport } from "@/hooks/export";

interface RecommendationActionsProps {
  onNavigate: (page: "prediction" | "reports") => void;
  selectedProject: ProjectProposal;
}

export function RecommendationActions({
  onNavigate,
  selectedProject,
}: RecommendationActionsProps) {
  const { exportProjectPdf, isExporting } = useIndividualProjectExport();

  return (
    <div className="flex gap-3 justify-center mb-6">
      <Button
        variant="outline"
        onClick={() => onNavigate("prediction")}
        className="border-primary cursor-pointer text-primary hover:bg-primary/10"
      >
        Back to Predictions
      </Button>
      <Button
        className="bg-primary cursor-pointer hover:bg-primary/90"
        title="Export functionality coming soon"
        onClick={() => exportProjectPdf(selectedProject?.id)}
        disabled={isExporting}
      >
        <Download className="w-4 h-4 mr-2" />
        {isExporting ? "Preparing PDF..." : "Export Full Result"}
      </Button>
    </div>
  );
}
