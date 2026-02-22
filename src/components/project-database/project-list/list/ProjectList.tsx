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
import { ProjectListItemComponent } from "@/components/project-database/project-list-item/project-list-item/ProjectListItem";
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
interface ProjectListProps {
  projects: ProjectListItem[];
  isLoading: boolean;
  isFetching?: boolean;
  totalProjectsCount: number;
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
  if (isLoading) {
    return (
      <Card className="shadow-md max-w-5xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className=" text-lg font-bold text-primary">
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
    const maxPagesToShow = 7; // Max page numbers to display
    const siblingCount = 1; // Pages around current page

    if (pageCount <= maxPagesToShow) {
      // Show all pages if within max
      for (let i = 1; i <= pageCount; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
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
    <>
      <Card className=" shadow-md max-w-5xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className=" text-lg font-bold text-primary">
              Project Proposals
            </CardTitle>
            <CardDescription className="text-right">
              {itemCount} on this page • {totalProjectsCount} total
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          {isFetching ? (
            <ProjectListSkeleton />
          ) : (
            <>
              <div className="space-y-3 -mt-4">
                {projects.map((project) => (
                  <ProjectListItemComponent
                    key={project.id}
                    project={project}
                    onClassificationSelect={onClassificationSelect}
                    onNavigate={onNavigate}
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
        </CardContent>
      </Card>

      {pageCount > 1 && projects.length > 0 && (
        <div className="pt-6 max-w-5xl mx-auto">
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
    </>
  );
}
