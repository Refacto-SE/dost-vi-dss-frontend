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
      <Card className="mx-auto w-full min-w-0 max-w-5xl border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
        <CardHeader className="px-4 sm:px-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
            <CardTitle className="min-w-0 text-lg font-semibold tracking-tight text-primary">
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
    <Card className="mx-auto w-full min-w-0 max-w-5xl border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
      <CardHeader className="px-4 sm:px-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
          <CardTitle className="min-w-0 text-lg font-semibold tracking-tight text-primary">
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
              <div className="text-center py-12">
                <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground text-lg font-medium">
                  No projects in the database yet
                </p>
                <p className="text-muted-foreground text-sm mt-2">
                  Add your first project to get started.
                </p>
              </div>
            )}

            {isFilteredEmpty && (
              <div className="text-center py-12">
                <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground text-lg">
                  {getEmptyStateMessage()}
                </p>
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
