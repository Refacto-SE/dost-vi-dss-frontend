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
import { ProjectListItemComponent } from "@/components/project-database/project-list-item/ProjectListItem";
import { ProjectListSkeleton } from "../list-skeleton";
interface ProjectListProps {
  projects: ProjectListItem[];
  isLoading: boolean;
  totalProjectsCount: number;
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
  totalProjectsCount,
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

  const isDatabaseEmpty = totalProjectsCount === 0;
  const isFilteredEmpty =
    !isDatabaseEmpty && projects.length === 0 && hasSearchTerm;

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
    <Card className=" shadow-md max-w-5xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className=" text-lg font-bold text-primary">
            Project Proposals
          </CardTitle>
          <CardDescription className="text-right">
            {projects.length} {projects.length === 1 ? "project" : "projects"}{" "}
            found
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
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
      </CardContent>
    </Card>
  );
}
