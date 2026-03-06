"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { toast } from "sonner";
import type {
  ProjectListItem as ProjectListItemType,
  ProjectStatus,
} from "@/types/project-database";
import { StatusBadge } from "@/components/project-database/project-status/StatusBadges";
import { useProjectSelection } from "@/stores";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { useDeleteProject } from "@/hooks/project-database";
import { ProjectInfoGrid } from "@/components/project-database/project-list-item/project-grid";
import { ProjectActionMenu } from "@/components/project-database/project-list-item/project-action-menu";
import { fetchProjectExportData } from "@/services/pdf-export.service";
import { adaptExportDataToPdfProps } from "@/utils/pdf-export/export-adapter";

interface ProjectListItemProps {
  project: ProjectListItemType;
  onClassificationSelect: (
    projectId: string,
    projectTitle: string,
    newClassification: ProjectStatus
  ) => void;
  onNavigate: (page: string) => void;
}

export function ProjectListItemComponent({
  project,
  onClassificationSelect,
  onNavigate,
}: ProjectListItemProps) {
  const { setSelectedProjectId } = useProjectSelection();
  const deleteProject = useDeleteProject();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const successRate =
    typeof project.overall_success_rate === "number"
      ? project.overall_success_rate
      : 0;

  const handleViewDetails = () => {
    setSelectedProjectId(project.id);
    onNavigate(`/prediction?projectId=${encodeURIComponent(project.id)}`);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteProject.mutateAsync(project.id);
      setIsDeleteDialogOpen(false);
    } catch (error) {
      console.error("Failed to delete project:", error);
      toast.error("Failed to delete project. Please try again.");
    }
  };

  const handleExport = async () => {
    if (!project.id) {
      toast.error("Project ID is missing. Cannot export PDF.");
      return;
    }

    try {
      toast.info("Exporting project...");

      // Fetch fresh data for export
      const response = await fetchProjectExportData(project.id);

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
    }
  };

  return (
    <div className="border rounded-xl p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex-1 min-w-0">
          {/* Header Section */}
          <div>
            <h3
              className="font-semibold text-lg line-clamp-2 leading-snug mb-0.5 min-w-0"
              title={project.project_title}
            >
              {project.project_title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {project.proponent_name ?? ""}
            </p>
          </div>
        </div>

        {/* Action Buttons Section */}
        <div className="flex gap-2 items-center">
          <StatusBadge status={""} successRate={successRate} />
          <Button
            size="sm"
            onClick={handleViewDetails}
            className="bg-primary text-white hover:bg-blue-300 cursor-pointer"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
          <ProjectActionMenu
            onExport={handleExport}
            onDelete={() => setIsDeleteDialogOpen(true)}
          />
        </div>
      </div>

      {/* Info Grid Section */}
      <ProjectInfoGrid
        sector={project.sector ?? ""}
        budget={project.budget ?? 0}
        lastUpdated={project.last_updated ?? ""}
        successRate={successRate}
        status={project.status ?? "INPROGRESS"}
        onStatusChange={(value) =>
          onClassificationSelect(project.id, project.project_title ?? "", value)
        }
        isStatusDisabled={(project.status ?? "INPROGRESS") !== "INPROGRESS"}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Project"
        description={
          <>
            Are you sure you want to delete{" "}
            <strong className="wrap-break-word">
              &quot;{project.project_title}&quot;
            </strong>
            ? This action cannot be undone.
          </>
        }
        onConfirm={handleConfirmDelete}
        isLoading={deleteProject.isPending}
      />
    </div>
  );
}
