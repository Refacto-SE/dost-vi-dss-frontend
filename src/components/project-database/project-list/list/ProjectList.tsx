import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";

import { Database } from "lucide-react";
import {
  ProjectListItem,
  ProjectStatus,
} from "@/types/project-database/project.type";
import { ProjectListItemComponent } from "@/components/project-database/project-list-item";
import { ProjectListSkeleton } from "../list-skeleton";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { ExportPopover } from "@/components/project-database/project-list/export-popover";
import { useProjectExport } from "@/hooks/project-database/useProjectExport";
import { SearchX } from "lucide-react";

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
  onClearSearch?: () => void;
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
  onClearSearch,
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
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold tracking-tight text-primary">
              Project Proposals
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <ProjectListSkeleton />
        </CardContent>
      </Card>
    );
  }

  const isDatabaseEmpty = totalProjectsCount === 0 && !hasSearchTerm;
  const isFilteredEmpty = projects.length === 0 && hasSearchTerm;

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

  // Helper function to generate pagination numbers with ellipsis
  const getPaginationNumbers = () => {
    const pages: (number | string)[] = [];
    const maxPagesToShow = 7;
    const siblingCount = 1;

    if (pageCount <= maxPagesToShow) {
      for (let i = 1; i <= pageCount; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);

      // Calculate range around current page
      const leftSibling = Math.max(currentPage - siblingCount, 2);
      const rightSibling = Math.min(currentPage + siblingCount, pageCount - 1);

      // Add left ellipsis if needed
      if (leftSibling > 2) {
        pages.push("...");
      }

      // Add pages around current
      for (let i = leftSibling; i <= rightSibling; i++) {
        pages.push(i);
      }

      // Add right ellipsis if needed
      if (rightSibling < pageCount - 1) {
        pages.push("...");
      }

      // Always show last page
      if (pageCount > 1) {
        pages.push(pageCount);
      }
    }

    return pages;
  };

  return (
    <Card className="max-w-5xl mx-auto border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold tracking-tight text-primary">
            Project Proposals
          </CardTitle>
          <div className="flex items-center gap-4">
            <CardDescription className="text-right">
              {itemCount} on this page • {totalAllProjects} total
            </CardDescription>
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
      </CardHeader>
      <CardContent>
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
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-6 py-10 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
                  <Database className="h-7 w-7 text-[#0033A0]" />
                </div>
                <p className="text-lg font-semibold tracking-tight text-slate-900">
                  No projects in the database yet
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Add your first project to get started.
                </p>
              </div>
            )}

            {isFilteredEmpty && (
              <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 px-6 py-10 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
                  <SearchX className="h-7 w-7 text-[#0033A0]" />
                </div>
                <p className="text-lg font-semibold tracking-tight text-slate-900">
                  {getEmptyStateMessage()}
                </p>
                <p className="mt-2 text-sm text-slate-500">
                  Try a different title, company, or sector.
                </p>
                {onClearSearch && (
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className="mt-5 inline-flex items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-[#0033A0] shadow-sm transition-colors hover:bg-[#0033A0]/5"
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}
          </>
        )}

        {pageCount > 1 && projects.length > 0 && (
          <div className="pt-6">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => onPageChange(currentPage - 1)}
                    className={
                      !hasPreviousPage || isFetching
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>

                {getPaginationNumbers().map((page, index) => (
                  <PaginationItem key={`${page}-${index}`}>
                    {page === "..." ? (
                      <PaginationEllipsis />
                    ) : (
                      <PaginationLink
                        onClick={() => onPageChange(page as number)}
                        isActive={currentPage === page}
                        className="cursor-pointer"
                      >
                        {page}
                      </PaginationLink>
                    )}
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => onPageChange(currentPage + 1)}
                    className={
                      !hasNextPage || isFetching
                        ? "pointer-events-none opacity-50"
                        : "cursor-pointer"
                    }
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
