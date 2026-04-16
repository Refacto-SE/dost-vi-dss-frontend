"use client";

import React, { useMemo, useCallback } from "react";
import { Database } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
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
  useUpdateProjectStatus,
  useProjectStatusCounts,
} from "@/hooks/project-database";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";
import {
  createQueryString,
  buildListParams,
} from "@/utils/project-database/queryParamHelper";
import { ProjectDatabaseTourProvider } from "@/components/project-database/project-database-tour";

export function SimpleDatabasePage({ onNavigate }: SimpleDatabasePageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const currentPage = Number(searchParams.get("page")) || 1;

  const statusFilter =
    (searchParams.get("status")?.toUpperCase() as ProjectStatus) || null;
  const searchTerm = searchParams.get("q") || "";

  const [confirmDialog, setConfirmDialog] =
    React.useState<ConfirmDialogState | null>(null);
  const pageLimit = 5;
  const normalizedSearchTerm = searchTerm.trim();

  const updateUrl = useCallback(
    (params: Record<string, string | number | null>) => {
      const queryString = createQueryString(searchParams, params);
      router.push(`${pathname}?${queryString}`, { scroll: false });
    },
    [searchParams, pathname, router]
  );

  const listParams = useMemo(
    () =>
      buildListParams(
        currentPage,
        pageLimit,
        normalizedSearchTerm,
        statusFilter
      ),
    [currentPage, normalizedSearchTerm, statusFilter]
  );

  const listQuery = useProjects(listParams);
  const projectsFromApi = listQuery.data?.data ?? [];
  const paginationMeta = listQuery.data?.meta;
  const isLoading = listQuery.isLoading;
  const isFetching = listQuery.isFetching;

  const updateStatus = useUpdateProjectStatus();
  const {
    counts: statusCounts,
    isLoading: isCountsLoading,
    isFetching: isCountsFetching,
    isSuccess: isStatusCountsSuccess,
  } = useProjectStatusCounts();

  const totalAllProjects = useMemo(() => {
    return Object.values(statusCounts).reduce((sum, count) => sum + count, 0);
  }, [statusCounts]);

  const showProjectDatabaseTour = isStatusCountsSuccess && totalAllProjects > 0;

  const handleSearchChange = (value: string) => {
    const limitedValue = value.slice(0, 100);
    updateUrl({ q: limitedValue, page: 1 });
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
    const newStatus = statusFilter === status ? null : status;
    updateUrl({ status: newStatus?.toLowerCase() ?? null, page: 1 });
  };

  const handleClearFilters = () => {
    updateUrl({ q: null, status: null, page: 1 });
  };

  const handlePageChange = (page: number) => {
    updateUrl({ page });
  };

  return (
    <ProjectDatabaseTourProvider tourEnabled={showProjectDatabaseTour}>
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
              <Database className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-primary">
              Projects Database
            </h1>
          </div>
          <p className="text-slate-600">
            View and manage all project proposals with their evaluation status
          </p>
        </div>

        <SearchCard
          searchTerm={searchTerm}
          onSearchChange={handleSearchChange}
        />

        <SummaryCards
          statusCounts={statusCounts}
          isLoading={isCountsLoading || isCountsFetching}
          selectedStatus={statusFilter}
          onStatusSelect={handleStatusSelect}
        />

        <ProjectList
          projects={projectsFromApi}
          isLoading={isLoading}
          isFetching={isFetching}
          totalProjectsCount={paginationMeta?.totalCount ?? 0}
          totalAllProjects={totalAllProjects}
          itemCount={projectsFromApi.length}
          currentPage={paginationMeta?.page ?? currentPage}
          pageCount={paginationMeta?.pageCount ?? 1}
          hasNextPage={paginationMeta?.hasNextPage ?? false}
          hasPreviousPage={paginationMeta?.hasPreviousPage ?? currentPage > 1}
          onPageChange={handlePageChange}
          hasSearchTerm={normalizedSearchTerm.length > 0 || !!statusFilter}
          onClassificationSelect={handleClassificationSelect}
          onNavigate={onNavigate}
          currentStatus={statusFilter}
          searchTerm={searchTerm}
          onClearSearch={() => handleSearchChange("")}
          onClearFilter={() => updateUrl({ status: null, page: 1 })}
          onClearFilters={handleClearFilters}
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
    </ProjectDatabaseTourProvider>
  );
}
