"use client";

import type { SimpleDatabasePageProps } from "@/types/project-database/project.type";
import { SearchCard } from "@/components/project-database/search-project";
import { SummaryCards } from "@/components/project-database/summary-cards";
import { ProjectList } from "@/components/project-database/project-list/list";
import { useSimpleDatabasePage } from "@/hooks/project-database/useSimpleDatabasePage";
import { ProjectDatabaseTourProvider } from "@/components/project-database/project-database-tour";
import { RepaymentRateStatusDialog } from "@/components/project-database/repayment-rate-status-dialog";
import { ProjectDatabaseHeader } from "@/components/project-database/database-layout/ProjectDatabaseHeader";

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
      <div className="max-w-7xl mx-auto space-y-6">
        <ProjectDatabaseHeader />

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
