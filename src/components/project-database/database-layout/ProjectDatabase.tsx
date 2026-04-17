"use client";

import React, { useMemo, useCallback } from "react";
import { Database } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { toast } from "sonner";
import {
  ProjectStatus,
  SimpleDatabasePageProps,
  StatusUpdateDialogState,
} from "@/types/project-database/project.type";
import { SearchCard } from "@/components/project-database/search-project";
import { SummaryCards } from "@/components/project-database/summary-cards";
import { ProjectList } from "@/components/project-database/project-list/list";
import {
  useProjects,
  useUpdateProjectStatus,
  useProjectStatusCounts,
} from "@/hooks/project-database";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import {
  createQueryString,
  buildListParams,
} from "@/utils/project-database/queryParamHelper";
import { ProjectDatabaseTourProvider } from "@/components/project-database/project-database-tour";
import { cn } from "@/lib/utils";
import {
  formatStatusLabel,
  isValidRepaymentRateInput,
  STATUSES_REQUIRING_REPAYMENT_RATE,
} from "@/utils/project-database/projectDatabaseHelper";

export function SimpleDatabasePage({ onNavigate }: SimpleDatabasePageProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const currentPage = Number(searchParams.get("page")) || 1;

  const statusFilter =
    (searchParams.get("status")?.toUpperCase() as ProjectStatus) || null;
  const searchTerm = searchParams.get("q") || "";

  const [statusUpdateDialog, setStatusUpdateDialog] =
    React.useState<StatusUpdateDialogState | null>(null);
  const [repaymentRateInput, setRepaymentRateInput] = React.useState("");
  const [modalError, setModalError] = React.useState<string | null>(null);
  const pageLimit = 5;
  const normalizedSearchTerm = searchTerm.trim();
  const repaymentRateValue = Number(repaymentRateInput);
  const isRepaymentRateValid = isValidRepaymentRateInput(repaymentRateInput);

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

        <AlertDialog
          open={!!statusUpdateDialog}
          onOpenChange={(open) => !open && closeStatusUpdateDialog()}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>
                Mark as{" "}
                {formatStatusLabel(
                  statusUpdateDialog?.newStatus ?? "INPROGRESS"
                )}
              </AlertDialogTitle>
              <AlertDialogDescription>
                Please enter the repayment rate for this project to finalize the
                status update.
                {statusUpdateDialog?.projectTitle ? (
                  <>
                    {" "}
                    Project:{" "}
                    <strong>
                      &quot;{statusUpdateDialog.projectTitle}&quot;
                    </strong>
                    .
                  </>
                ) : null}
              </AlertDialogDescription>
            </AlertDialogHeader>

            <div className="space-y-2">
              <label
                htmlFor="repayment-rate"
                className="text-sm font-medium text-foreground"
              >
                Repayment Rate(%)
              </label>
              <Input
                id="repayment-rate"
                type="number"
                min={0}
                max={100}
                value={repaymentRateInput}
                onChange={(e) => {
                  setRepaymentRateInput(e.target.value);
                  setModalError(null);
                }}
                placeholder="0 - 100"
              />
              <p className="text-xs text-muted-foreground">
                Enter a repayment rate between 0 and 100
              </p>
              {repaymentRateInput.trim() !== "" && !isRepaymentRateValid ? (
                <p className="text-sm text-destructive">
                  Repayment rate must be a number between 0 and 100.
                </p>
              ) : null}
              {modalError ? (
                <p className="text-sm text-destructive">{modalError}</p>
              ) : null}
            </div>

            <AlertDialogFooter>
              <AlertDialogCancel disabled={updateStatus.isPending}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={(e) => {
                  e.preventDefault();
                  void confirmClassificationChange();
                }}
                className={cn("bg-primary text-white hover:bg-blue-300")}
                disabled={!isRepaymentRateValid || updateStatus.isPending}
              >
                {updateStatus.isPending ? "Saving..." : "Confirm"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </ProjectDatabaseTourProvider>
  );
}
