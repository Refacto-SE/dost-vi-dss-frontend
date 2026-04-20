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
    if (STATUSES_REQUIRING_REPAYMENT_RATE.includes(newClassification)) {
      setRepaymentRateInput("");
      setModalError(null);
      setStatusUpdateDialog({
        open: true,
        projectId,
        projectTitle,
        newStatus: newClassification,
      });
      return;
    }
    setStatusUpdateDialog(null);
    setRepaymentRateInput("");
    setModalError(null);
    void updateStatus
      .mutateAsync({
        projectId,
        status: newClassification as "INPROGRESS",
      })
      .catch((error) => {
        const fallbackMessage =
          "Failed to update project status. Please try again.";
        toast.error(error instanceof Error ? error.message : fallbackMessage);
      });
  };

  const closeStatusUpdateDialog = () => {
    setStatusUpdateDialog(null);
    setRepaymentRateInput("");
    setModalError(null);
  };

  const confirmClassificationChange = async () => {
    if (!statusUpdateDialog || !isRepaymentRateValid) return;

    setModalError(null);
    try {
      await updateStatus.mutateAsync({
        projectId: statusUpdateDialog.projectId,
        status: statusUpdateDialog.newStatus,
        repayment_rate: repaymentRateValue,
      });
      closeStatusUpdateDialog();
    } catch (error) {
      const fallbackMessage =
        "Failed to update project status. Please check the repayment rate and try again.";
      setModalError(error instanceof Error ? error.message : fallbackMessage);
    }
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
