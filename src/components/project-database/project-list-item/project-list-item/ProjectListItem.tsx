"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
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
    onNavigate("prediction");
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteProject.mutateAsync(project.id);
      setIsDeleteDialogOpen(false);
    } catch (error) {
      console.error("Failed to delete project:", error);
    }
  };

  const handleExport = () => {
    // TODO: Add export logic here
  };

  return (
    <div className="border rounded-xl p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          {/* Header Section */}
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <h3
                className="font-semibold text-lg truncate flex-1"
                title={project.project_title}
              >
                {project.project_title}
              </h3>
              <StatusBadge status={""} successRate={successRate} />
            </div>
            <p className="text-sm text-muted-foreground">
              {project.proponent?.name ?? ""}
            </p>
          </div>

          {/* Info Grid Section */}
          <ProjectInfoGrid
            sector={project.sector ?? ""}
            budget={project.budget ?? 0}
            lastUpdated={project.last_updated ?? ""}
            successRate={successRate}
            status={project.status ?? "INPROGRESS"}
            onStatusChange={(value) =>
              onClassificationSelect(
                project.id,
                project.project_title ?? "",
                value
              )
            }
            isStatusDisabled={(project.status ?? "INPROGRESS") !== "INPROGRESS"}
          />
        </div>

        {/* Action Buttons Section */}
        <div className="flex gap-2 items-center">
          <Button
            size="sm"
            onClick={handleViewDetails}
            className="bg-blue-500 text-white hover:bg-blue-300"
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

      {/* Delete Confirmation Dialog */}
      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Project"
        description="Are you sure you want to delete this project?"
        onConfirm={handleConfirmDelete}
        isLoading={deleteProject.isPending}
      />
    </div>
  );
}
