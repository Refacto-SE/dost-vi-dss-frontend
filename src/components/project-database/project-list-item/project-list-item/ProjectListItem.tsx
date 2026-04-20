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
    } catch (error) {
      console.error("Failed to delete project:", error);
      toast.error("Failed to delete project. Please try again.");
    }
  };

  return (
    <div className="min-w-0 max-w-full rounded-xl border border-slate-200/80 bg-white/75 p-4 shadow-sm transition-all duration-200 hover:border-slate-300 hover:shadow-md">
      <div className="mb-3 flex min-w-0 flex-col gap-3 lg:flex-row lg:items-start lg:justify-between lg:gap-x-4">
        <div className="min-w-0 flex-1">
          <h3
            className="mb-0.5 min-w-0 line-clamp-2 text-lg font-semibold leading-snug lg:line-clamp-none"
            title={project.project_title}
          >
            {project.project_title}
          </h3>
          <p className="text-sm text-muted-foreground wrap-break-word">
            {project.proponent_name ?? ""}
          </p>
        </div>

        {/* Until lg: stacked actions (full-width button). lg+: badge, View Details, menu in one row. */}
        <div className="grid w-full max-w-full grid-cols-[1fr_auto] gap-x-2 gap-y-2 lg:flex lg:w-auto lg:shrink-0 lg:items-center lg:gap-2">
          <span className="col-start-1 row-start-1 justify-self-start self-center lg:order-1">
            <StatusBadge status={""} successRate={successRate} />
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
            className="col-span-2 row-start-2 min-h-10 w-full min-w-0 cursor-pointer touch-manipulation bg-primary text-white hover:bg-primary/90 lg:order-2 lg:col-span-1 lg:row-start-1 lg:w-auto lg:min-h-0"
            aria-label="View project details"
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
