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

      <SummaryCards projects={searchProject} />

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
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md mx-4 shadow-xl">
            <h3 className="text-lg font-semibold mb-2">
              Confirm Classification Change
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to change{" "}
              <strong>&quot;{confirmDialog.projectTitle}&quot;</strong> to{" "}
              <strong>{confirmDialog.newStatus}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={cancelClassificationChange}
                className="px-4 py-2 text-white bg-red-500 hover:bg-red-300 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmClassificationChange}
                disabled={updateStatus.isPending}
                className="px-4 py-2 bg-primary text-white rounded-md hover:bg-blue-300 transition-colors"
              >
                {updateStatus.isPending ? "Saving..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
