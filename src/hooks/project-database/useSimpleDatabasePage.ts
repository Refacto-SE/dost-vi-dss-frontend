"use client";

import React, { useMemo, useCallback } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { toast } from "sonner";
import type {
  ProjectStatus,
  StatusUpdateDialogState,
} from "@/types/project-database/project.type";
import {
  useProjects,
  useUpdateProjectStatus,
  useProjectStatusCounts,
} from "./useProjects";
import {
  createQueryString,
  buildListParams,
} from "@/utils/project-database/queryParamHelper";
import {
  isValidRepaymentRateInput,
  STATUSES_REQUIRING_REPAYMENT_RATE,
} from "@/utils/project-database/projectDatabaseHelper";

const PAGE_LIMIT = 5;

export function useSimpleDatabasePage() {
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
        PAGE_LIMIT,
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

  const handleRepaymentInputChange = (value: string) => {
    setRepaymentRateInput(value);
    setModalError(null);
  };

  return {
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
  };
}
