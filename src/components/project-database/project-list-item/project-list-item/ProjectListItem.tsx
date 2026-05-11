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
import { useIndividualProjectExport } from "@/hooks/export";

interface ProjectListItemProps {
  project: ProjectListItemType;
  onClassificationSelect: (
    projectId: string,
    projectTitle: string,
    newClassification: ProjectStatus
  ) => void;
  onNavigate: (page: string) => void;
  isTourRowAnchor?: boolean;
}

export function ProjectListItemComponent({
  project,
  onClassificationSelect,
  onNavigate,
  isTourRowAnchor = false,
}: ProjectListItemProps) {
  const { setSelectedProjectId } = useProjectSelection();
  const deleteProject = useDeleteProject();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const { exportProjectPdf, isExporting } = useIndividualProjectExport();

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
      toast.success("Project deleted successfully.");
    } catch (error) {
      console.error("Failed to delete project:", error);
      toast.error("Failed to delete project. Please try again.");
    }
  };

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white/75 p-4 shadow-sm transition-all duration-200 hover:shadow-md hover:border-slate-300">
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3 lg:gap-4 mb-3">
        <div className="flex-1 min-w-0 w-full">
          {/* Header Section */}
          <div>
            <h3
              className="font-semibold text-lg line-clamp-2 leading-snug mb-0.5 min-w-0"
              title={project.project_title}
            >
              {project.project_title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {project.proponent_name ?? ""}
            </p>
          </div>
        </div>

        {/* Until lg: stacked actions (full-width button). lg+: badge, View Details, menu in one row. */}
        <div className="grid w-full grid-cols-[1fr_auto] gap-x-2 gap-y-2 lg:flex lg:w-auto lg:shrink-0 lg:items-center lg:gap-2">
          <span className="col-start-1 row-start-1 justify-self-start self-center lg:order-1">
            <StatusBadge status={project.status_label ?? ""} />
          </span>
          <div className="col-start-2 row-start-1 justify-self-end self-center lg:order-3 lg:justify-self-auto">
            <ProjectActionMenu
              onExport={() => exportProjectPdf(project?.id)}
              onDelete={() => setIsDeleteDialogOpen(true)}
              isExporting={isExporting}
              dataTourAnchor={isTourRowAnchor}
            />
          </div>
          <Button
            size="sm"
            onClick={handleViewDetails}
            className="col-span-2 lg:col-span-1 lg:order-2 w-full lg:w-auto cursor-pointer bg-primary text-white hover:bg-primary/90"
          >
            <Eye className="mr-2 h-4 w-4 shrink-0" />
            View Details
          </Button>
        </div>
      </div>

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
        dataTourAnchor={isTourRowAnchor}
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
