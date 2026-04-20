"use client";

import { Database } from "lucide-react";
import type { SimpleDatabasePageProps } from "@/types/project-database/project.type";
import { SearchCard } from "@/components/project-database/search-project";
import { SummaryCards } from "@/components/project-database/summary-cards";
import { ProjectList } from "@/components/project-database/project-list/list";
import { useSimpleDatabasePage } from "@/hooks/project-database/useSimpleDatabasePage";
import { ProjectDatabaseTourProvider } from "@/components/project-database/project-database-tour";
import { RepaymentRateStatusDialog } from "@/components/project-database/repayment-rate-status-dialog";

export function SimpleDatabasePage({ onNavigate }: SimpleDatabasePageProps) {
  const {
    searchTerm,
    statusFilter,
    normalizedSearchTerm,
    currentPage,
    statusUpdateDialog,
    repaymentRateInput,
    isRepaymentRateValid,
    modalError,
    projectsFromApi,
    paginationMeta,
    isLoading,
    isFetching,
    updateStatus,
    statusCounts,
    isCountsLoading,
    isCountsFetching,
    totalAllProjects,
    showProjectDatabaseTour,
    handleSearchChange,
    handleClassificationSelect,
    closeStatusUpdateDialog,
    confirmClassificationChange,
    handleStatusSelect,
    handleClearFilters,
    handlePageChange,
    updateUrl,
    handleRepaymentInputChange,
  } = useSimpleDatabasePage();

  return (
    <ProjectDatabaseTourProvider tourEnabled={showProjectDatabaseTour}>
      <div className="mx-auto min-w-0 max-w-7xl space-y-6 px-3 sm:px-4 lg:px-6">
        <div className="text-center">
          <div className="mb-2 flex flex-wrap items-center justify-center gap-2">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
              <Database className="h-5 w-5 text-primary" />
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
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

        <RepaymentRateStatusDialog
          open={!!statusUpdateDialog}
          dialog={statusUpdateDialog}
          repaymentRateInput={repaymentRateInput}
          onRepaymentRateChange={handleRepaymentInputChange}
          isRepaymentRateValid={isRepaymentRateValid}
          modalError={modalError}
          isUpdatePending={updateStatus.isPending}
          onClose={closeStatusUpdateDialog}
          onConfirm={confirmClassificationChange}
        />
      </div>
    </ProjectDatabaseTourProvider>
  );
}
