import { useState } from "react";
import { Button } from "@/components/ui";
import { ProjectProposal } from "@/types/prediction";
import { Lightbulb, Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { useProjectSelection } from "@/stores";
import { toast } from "sonner";
import { fetchProjectExportData } from "@/services/pdf-export.service";
import { adaptExportDataToPdfProps } from "@/utils/pdf-export/export-adapter";

interface ButtonsGroupProps {
  selectedProject: ProjectProposal;
}

export function ButtonsGroup({ selectedProject }: ButtonsGroupProps) {
  const router = useRouter();
  const { selectedProjectId } = useProjectSelection();

  const recommendationPath = selectedProjectId
    ? `/recommendation?projectId=${encodeURIComponent(selectedProjectId)}`
    : "/recommendation";

  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    if (!selectedProject?.id) {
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
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button
        onClick={() => router.push(recommendationPath)}
        className="bg-primary cursor-pointer hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all"
        size="lg"
      >
        <Lightbulb className="w-5 h-5 mr-2" />
        View AI Recommendations
      </Button>

      <Button
        variant="outline"
        size="lg"
        className="border-primary cursor-pointer text-primary hover:bg-primary/10"
        onClick={handleExport}
        disabled={isExporting}
      >
        <Download className="w-5 h-5 mr-2" />
        {isExporting ? "Preparing PDF..." : "Export Full Result"}
      </Button>

      <Button
        variant="outline"
        size="lg"
        onClick={() => router.push("/upload-project")}
        className="border-primary cursor-pointer text-primary hover:bg-primary/10"
      >
        Upload Another Proposal
      </Button>
    </div>
  );
}
