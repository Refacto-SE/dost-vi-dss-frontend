import React, { useMemo, useState } from "react";
import { Database } from "lucide-react";
import {
  ProjectStatus,
  SimpleDatabasePageProps,
  ConfirmDialogState,
} from "@/types/project-database/project.type";
import { SearchCard } from "@/components/project-database/search-project";
import { SummaryCards } from "@/components/project-database/summary-cards";
import { ProjectList } from "@/components/project-database/project-list/list";
import {
  useProjects,
  useSearchProjects,
  useUpdateProjectStatus,
  useProjectStatusCounts,
} from "@/hooks/project-database";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

export function SimpleDatabasePage({ onNavigate }: SimpleDatabasePageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [confirmDialog, setConfirmDialog] = useState<ConfirmDialogState | null>(
    null
  );
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageLimit = 5;
  const normalizedSearchTerm = searchTerm.trim();
  const isSearching = normalizedSearchTerm.length > 0;

  const listParams = useMemo(
    () => ({
      status: statusFilter ?? undefined,
      page: currentPage,
      limit: pageLimit,
    }),
    [statusFilter, currentPage]
  );

  const searchParams = useMemo(
    () => ({
      search: normalizedSearchTerm,
      status: statusFilter ?? undefined,
      page: currentPage,
      limit: pageLimit,
    }),
    [normalizedSearchTerm, statusFilter, currentPage]
  );

  const listQuery = useProjects(listParams);
  const searchQuery = useSearchProjects(searchParams);
  const activeQuery = isSearching ? searchQuery : listQuery;
  const projects = activeQuery.data?.data ?? [];
  const paginationMeta = activeQuery.data?.meta;
  const isLoading = activeQuery.isLoading;
  const isFetching = activeQuery.isFetching;
  const updateStatus = useUpdateProjectStatus();
  const {
    counts: statusCounts,
    isLoading: isCountsLoading,
    isFetching: isCountsFetching,
  } = useProjectStatusCounts();

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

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

  const handleStatusSelect = (status: ProjectStatus) => {
    setStatusFilter((prev) => (prev === status ? null : status));
    setCurrentPage(1);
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

      <SearchCard searchTerm={searchTerm} onSearchChange={handleSearchChange} />

      <SummaryCards
        statusCounts={statusCounts}
        isLoading={isCountsLoading || isCountsFetching}
        selectedStatus={statusFilter}
        onStatusSelect={handleStatusSelect}
      />

      <ProjectList
        projects={projects}
        isLoading={isLoading}
        isFetching={isFetching}
        totalProjectsCount={paginationMeta?.totalCount ?? projects.length}
        itemCount={paginationMeta?.itemCount ?? projects.length}
        currentPage={paginationMeta?.page ?? currentPage}
        pageCount={paginationMeta?.pageCount ?? 1}
        hasNextPage={paginationMeta?.hasNextPage ?? false}
        hasPreviousPage={paginationMeta?.hasPreviousPage ?? currentPage > 1}
        onPageChange={setCurrentPage}
        hasSearchTerm={normalizedSearchTerm.length > 0 || !!statusFilter}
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
