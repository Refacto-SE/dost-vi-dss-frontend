import React, { useMemo, useState } from "react";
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

  const [statusFilter, setStatusFilter] = useState<ProjectStatus | null>(null);

  const { data, isLoading } = useProjects();
  const updateStatus = useUpdateProjectStatus();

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

  const filteredProjects = useMemo(() => {
    let projects = data ?? [];

    // Filter by status if a filter is selected
    if (statusFilter) {
      projects = projects.filter((project) => project.status === statusFilter);
    }

    const term = searchTerm.trim().toLowerCase();
    if (!term) return projects;

    return projects.filter(
      (project: ProjectListItem) =>
        (project.project_title?.toLowerCase().includes(term) ?? false) ||
        (project.proponent?.name?.toLowerCase().includes(term) ?? false) ||
        (project.sector?.toLowerCase().includes(term) ?? false)
    );
  }, [data, searchTerm, statusFilter]);

  const handleStatusSelect = (status: ProjectStatus) => {
    setStatusFilter((prev) => (prev === status ? null : status));
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-5 pt-5">
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Database className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-bold text-primary">Projects Database</h1>
        </div>
        <p className="text-muted-foreground">
          View and manage all project proposals with their evaluation status
        </p>
      </div>

      <SearchCard searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <SummaryCards
        projects={data ?? []}
        isLoading={isLoading}
        selectedStatus={statusFilter}
        onStatusSelect={handleStatusSelect}
      />

      <ProjectList
        projects={filteredProjects}
        isLoading={isLoading}
        totalProjectsCount={data?.length ?? 0}
        hasSearchTerm={searchTerm.trim().length > 0 || !!statusFilter}
        onClassificationSelect={handleClassificationSelect}
        onNavigate={onNavigate}
        currentStatus={statusFilter}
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
