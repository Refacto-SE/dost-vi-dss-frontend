import { useState } from "react";
import { toast } from "sonner";
import { fetchProjectExportData } from "@/services/pdf_export.service";
import { adaptExportDataToPdfProps } from "@/utils/pdf-export/export-adapter";

export function useIndividualProjectExport() {
  const [isExporting, setIsExporting] = useState(false);

  const exportProjectPdf = async (projectId: string | undefined) => {
    if (!projectId) {
      toast.error("Project ID is missing. Cannot export PDF.");
      return;
    }

    if (isExporting) return; // Prevent double clicks

    try {
      setIsExporting(true);
      toast.info("Exporting project...");

      // Fetch fresh data for export
      const response = await fetchProjectExportData(projectId);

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
      document.body.appendChild(anchor); // Note: Make sure appendChild/removeChild are consistent
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);

      toast.success("Prediction report exported successfully.");
    } catch (error) {
      toast.error("Failed to export PDF. Please try again.");
      console.error("Prediction export failed:", error);
    } finally {
      setIsExporting(false);
    }
  };

  return { exportProjectPdf, isExporting };
}
