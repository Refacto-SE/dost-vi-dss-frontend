import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { ProjectProposal } from "@/types/prediction";
import { fetchProjectExportData } from "@/services/pdf-export.service";
import { adaptExportDataToPdfProps } from "@/utils/pdf-export/export-adapter";

interface RecommendationActionsProps {
  onNavigate: (page: "prediction" | "reports") => void;
  selectedProject: ProjectProposal;
}

export function RecommendationActions({
  onNavigate,
  selectedProject,
}: RecommendationActionsProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!selectedProject.id) {
      toast.error("Project ID is missing. Cannot export PDF.");
      return;
    }

    try {
      setIsExporting(true);
      toast.info("Exporting project...");

      // Fetch fresh data for export
      const response = await fetchProjectExportData(selectedProject.id);

      if (!response.success || !response.data) {
        throw new Error(response.message || "Failed to fetch export data");
      }

      // Adapt the data
      const adaptedData = adaptExportDataToPdfProps(response.data);

      const [{ pdf }, { PredictionPdfDocument }] = await Promise.all([
        import("@react-pdf/renderer"),
        import("@/components/pdf-export/PredictionPdfDocument"),
      ]);

      const fileTitle = adaptedData.selectedProject.title
        .trim()
        .replace(/[\\/:*?"<>|]+/g, "")
        .replace(/\s+/g, "-")
        .slice(0, 50);
      const fileName = `${fileTitle || "ai-prediction-result"}-report.pdf`;
      const pdfDocument = (
        <PredictionPdfDocument
          selectedProject={adaptedData.selectedProject}
          contributingFactors={adaptedData.contributingFactors}
          aiAnalysis={adaptedData.aiAnalysis}
          recommendations={adaptedData.recommendations}
          generatedAt={new Date().toISOString()}
        />
      );
      const blob = await pdf(pdfDocument).toBlob();
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = fileName;
      anchor.click();
      URL.revokeObjectURL(url);

      toast.success("Prediction report exported successfully.");
    } catch (error) {
      toast.error("Failed to export PDF. Please try again.");
      console.error("Prediction export failed:", error);
    } finally {
      setIsExporting(false);
    }
  };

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
        onClick={handleExport}
        disabled={isExporting}
      >
        <Download className="w-4 h-4 mr-2" />
        {isExporting ? "Preparing PDF..." : "Export Full Result"}
      </Button>
    </div>
  );
}
