import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import {
  ProjectListItem,
  ProjectStatus,
} from "@/types/project-database/project.type";
import { ProjectListItemComponent } from "@/components/project-database/project-list-item";
import { ProjectListSkeleton } from "../list-skeleton";
import { ExportPopover } from "@/components/project-database/project-list/export-popover";
import { useProjectExport } from "@/hooks/project-database/useProjectExport";
import { ProjectListEmptyState, ProjectListPagination } from "./components";

interface ProjectListProps {
  projects: ProjectListItem[];
  isLoading: boolean;
  isFetching?: boolean;
  totalProjectsCount: number;
  totalAllProjects: number;
  itemCount: number;
  currentPage: number;
  pageCount: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  onPageChange: (page: number) => void;
  hasSearchTerm: boolean;
  onClassificationSelect: (
    projectId: string,
    projectTitle: string,
    newClassification: ProjectStatus
  ) => void;
  onNavigate: (page: string) => void;
  currentStatus?: ProjectStatus | null;
  searchTerm: string;
  onClearSearch?: () => void;
  onClearFilter?: () => void;
  onClearFilters?: () => void;
}

export function ProjectList({
  projects,
  isLoading,
  isFetching,
  totalProjectsCount,
  totalAllProjects,
  itemCount,
  currentPage,
  pageCount,
  hasNextPage,
  hasPreviousPage,
  onPageChange,
  hasSearchTerm,
  onClassificationSelect,
  onNavigate,
  currentStatus,
  searchTerm,
  onClearSearch,
  onClearFilter,
  onClearFilters,
}: ProjectListProps) {
  const {
    exportToPdf,
    exportToExcel,
    isExportingPdf,
    isExportingExcel,
    fetchExportCount,
    filteredCount,
    isFetchingCount,
  } = useProjectExport();

  const tourRowAnchorIndex = React.useMemo(() => {
    const idx = projects.findIndex(
      (p) => (p.status ?? "INPROGRESS") === "INPROGRESS"
    );
    return idx >= 0 ? idx : 0;
  }, [projects]);

  if (isLoading) {
    return (
      <Card className="max-w-5xl mx-auto border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <Card className="max-w-5xl mx-auto border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold tracking-tight text-primary">
            <CardTitle className="text-lg font-semibold tracking-tight text-primary">
              Project Proposals
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="px-4 pb-6 sm:px-6">
          <ProjectListSkeleton />
        </CardContent>
      </Card>
    );
  }

  const isDatabaseEmpty = totalProjectsCount === 0 && !hasSearchTerm;
  const isFilteredEmpty = projects.length === 0 && hasSearchTerm;
  const hasSearchFilter = searchTerm.trim().length > 0;
  const hasStatusFilter = Boolean(currentStatus);

  const getEmptyStateMessage = () => {
    if (currentStatus) {
      const statusLabels: Record<ProjectStatus, string> = {
        INPROGRESS: "Ongoing",
        GRADUATED: "Graduated",
        TERMINATED: "Terminated",
        WITHDRAWN: "Withdrawn",
      };
      return `No ${statusLabels[currentStatus]} projects found.`;
    }
    return "No projects found matching your search criteria.";
  };

  return (
    <Card className="max-w-5xl mx-auto border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
    <Card className="max-w-5xl mx-auto border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold tracking-tight text-primary">
          <CardTitle className="text-lg font-semibold tracking-tight text-primary">
            Project Proposals
          </CardTitle>
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:shrink-0">
            <CardDescription className="text-left sm:text-right">
              {itemCount} on this page • {totalAllProjects} total
            </CardDescription>
            <div className="flex w-full sm:w-auto sm:justify-end">
              <ExportPopover
                totalProjects={totalAllProjects}
                onExportPdf={exportToPdf}
                onExportExcel={exportToExcel}
                isExportingPdf={isExportingPdf}
                isExportingExcel={isExportingExcel}
                onDateRangeChange={fetchExportCount}
                filteredCount={filteredCount}
                isFetchingCount={isFetchingCount}
              />
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="px-4 pb-6 sm:px-6">
        {isFetching ? (
          <ProjectListSkeleton />
        ) : (
          <>
            <div className="space-y-3 -mt-4">
              {projects.map((project, index) => (
                <ProjectListItemComponent
                  key={project.id}
                  project={project}
                  onClassificationSelect={onClassificationSelect}
                  onNavigate={onNavigate}
                  isTourRowAnchor={index === tourRowAnchorIndex}
                />
              ))}
            </div>

            {isDatabaseEmpty && (
              <ProjectListEmptyState
                variant="database"
                title="No projects in the database yet"
                description="Add your first project to get started."
              />
            )}

            {isFilteredEmpty && (
              <ProjectListEmptyState
                variant="filtered"
                title={getEmptyStateMessage()}
                description="Try a different title, company, or sector."
                clearActionLabel={
                  hasSearchFilter && hasStatusFilter
                    ? "Clear filters"
                    : hasStatusFilter
                      ? "Clear filter"
                      : "Clear search"
                }
                onClearAction={() => {
                  if (hasSearchFilter && hasStatusFilter && onClearFilters) {
                    onClearFilters();
                    return;
                  }

                  if (hasStatusFilter && onClearFilter) {
                    onClearFilter();
                    return;
                  }

                  if (onClearSearch) {
                    onClearSearch();
                  }
                }}
              />
            )}
          </>
        )}

        {pageCount > 1 && projects.length > 0 && (
          <ProjectListPagination
            currentPage={currentPage}
            pageCount={pageCount}
            hasNextPage={hasNextPage}
            hasPreviousPage={hasPreviousPage}
            isFetching={isFetching}
            onPageChange={onPageChange}
          />
        )}
      </CardContent>
    </Card>
  );
}
