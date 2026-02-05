"use client";

import React, { useMemo, useState, useTransition } from "react";
"use client";

import React, { useMemo, useState, useTransition, Suspense } from "react";
import { Database } from "lucide-react";
import {
  ProjectStatus,
  SimpleDatabasePageProps,
  ConfirmDialogState,
  ProjectListItem,
} from "@/types/project-database/project.type";
import { SearchCard } from "@/components/project-database/search-project";
import { SummaryCards } from "@/components/project-database/summary-cards";
import {
  ProjectListContainer,
  ProjectListSkeleton,
} from "@/components/project-database/project-list";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import { ProjectList } from "@/components/project-database/project-list";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import {
  useProjects,
  useUpdateProjectStatus,
} from "@/hooks/project-database";

export function SimpleDatabasePage({ onNavigate }: SimpleDatabasePageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(
    null
  );

  const [isPending, startTransition] = useTransition();
  const { data, isLoading, isError, isFetching, isFetched } = useProjects();
  const updateStatus = useUpdateProjectStatus();


  const isSummaryCountLoading =
    updateStatus.isPending || isPending || (isFetched && isFetching);
  const [isPending, startTransition] = useTransition();
  const { data, isLoading, isError, isFetching, isFetched } = useProjects();
  const updateClassification = useUpdateProjectClassification();

  // Loader should trigger only during status updates or the refetch they cause.
  // Avoid showing it on the very first load (before we have any data).
  const isSummaryCountLoading =
    updateClassification.isPending || isPending || (isFetched && isFetching);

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

    // Keep the rest of the UI visible; only counts will show skeletons.
    // `startTransition` scopes this as a low-priority UI update.
    startTransition(async () => {
      await updateClassification.mutateAsync({
        projectId: confirmDialog.projectId,
        classification: confirmDialog.newStatus,
      });
      setConfirmDialog(null);
    });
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

      <SummaryCards
        projects={searchProject}
        isCountLoading={isSummaryCountLoading}
      />

      {isLoading && (
        <div className="text-center text-muted-foreground">
          Loading projects…
        </div>
      )}
      {isError && (
        <div className="text-center text-destructive">
          Failed to load projects.
        </div>
      )}

      {isLoading && (
        <div className="text-center text-muted-foreground">
          Loading projects…
        </div>
      )}
      {isError && (
        <div className="text-center text-destructive">
          Failed to load projects.
        </div>
      )}

      <Suspense fallback={<ProjectListSkeleton items={3} />}>
        <ProjectListContainer
          searchTerm={searchTerm}
          onClassificationSelect={handleClassificationSelect}
          onNavigate={onNavigate}
          onClearSearch={handleClearSearch}
        />
      </Suspense>

      {confirmDialog && (
        <ConfirmationDialog
          open={confirmDialog.open}
          onOpenChange={(open) => {
            if (!open) cancelClassificationChange();
          }}
          title="Confirm Classification Change"
          description={
            <>
              Are you sure you want to change{" "}
              <strong>&quot;{confirmDialog.projectTitle}&quot;</strong> to{" "}
              <strong>{confirmDialog.newStatus}</strong>?
            </>
          }
          onConfirm={confirmClassificationChange}
          isConfirming={updateClassification.isPending}
          confirmText="Confirm"
          confirmLoadingText="Saving..."
          cancelText="Cancel"
          closeOnConfirm={false}
        />
      )}
    </div>
  );
}
