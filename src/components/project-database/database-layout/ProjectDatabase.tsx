import React, { useMemo, useState, useTransition } from "react";
import { Database } from "lucide-react";
import {
  ProjectStatus,
  SimpleDatabasePageProps,
  ConfirmDialogState,
  ProjectListItem,
} from "@/types/project-database/project.type";
import { SearchCard } from "@/components/project-database/search-project";
import { SummaryCards } from "@/components/project-database/summary-cards";
import { ProjectList } from "@/components/project-database/project-list/list";
import { useProjects, useUpdateProjectStatus } from "@/hooks/project-database";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export function SimpleDatabasePage({ onNavigate }: SimpleDatabasePageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(
    null
  );

  const { data, isFetching, isLoading } = useProjects();
  const updateStatus = useUpdateProjectStatus();
  const [isPending, startTransition] = useTransition();

  const handleClassificationSelect = (
    projectId: string,
    projectTitle: string,
    newClassification: ProjectStatus
  ) => {
    if (newClassification !== "INPROGRESS") {
      setConfirmDialog({
        open: true,
        projectId,
        projectTitle,
        newStatus: newClassification,
      });
    }
  };

  const confirmClassificationChange = async () => {
    if (!confirmDialog) return;

    await updateStatus.mutateAsync({
      projectId: confirmDialog.projectId,
      status: confirmDialog.newStatus,
    });

    setConfirmDialog(null);
  };

  const cancelClassificationChange = () => {
    setConfirmDialog(null);
  };

  const searchProject = useMemo(() => {
    const projects = data ?? [];
    const term = searchTerm.trim().toLowerCase();
    if (!term) return projects;
    return projects.filter(
      (project: ProjectListItem) =>
        (project.project_title?.toLowerCase().includes(term) ?? false) ||
        (project.proponent?.name?.toLowerCase().includes(term) ?? false) ||
        (project.sector?.toLowerCase().includes(term) ?? false)
    );
  }, [data, searchTerm]);

  const handleClearSearch = () => {
    setSearchTerm("");
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2 mt-10">
          <Database className="w-6 h-6 text-primary" />
          <h1 className="text-4xl font-bold text-primary">Projects Database</h1>
        </div>
        <p className="text-muted-foreground">
          View and manage all project proposals with their evaluation status
        </p>
      </div>

      <SearchCard searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <SummaryCards projects={searchProject} isLoading={isLoading} />

      <ProjectList
        projects={searchProject}
        isLoading={isLoading}
        totalProjectsCount={data?.length ?? 0}
        hasSearchTerm={searchTerm.trim().length > 0}
        onClassificationSelect={handleClassificationSelect}
        onNavigate={onNavigate}
        onClearSearch={handleClearSearch}
      />

      <ConfirmationDialog
        open={!!confirmDialog}
        onOpenChange={(open) => !open && setConfirmDialog(null)}
        title="Confirm Classification Change"
        description={
          <>
            Are you sure you want to change{" "}
            <strong>&quot;{confirmDialog?.projectTitle}&quot;</strong> to{" "}
            <strong>{confirmDialog?.newStatus}</strong>?
          </>
        }
        onConfirm={confirmClassificationChange}
        isLoading={updateStatus.isPending}
      />
    </div>
  );
}
