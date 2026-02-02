import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Database } from "lucide-react";
import {
  ProjectListItem,
  ProjectStatus,
} from "@/types/project-database/project.type";
import { ProjectListItemComponent } from "@/components/project-database/project-list-item/ProjectListItem";

interface ProjectListProps {
  projects: ProjectListItem[];
  onClassificationSelect: (
    projectId: string,
    projectTitle: string,
    newClassification: ProjectStatus
  ) => void;
  onNavigate: (page: string) => void;
  onClearSearch: () => void;
}

export function ProjectList({
  projects,
  onClassificationSelect,
  onNavigate,
  onClearSearch,
}: ProjectListProps) {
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

        {projects.length === 0 && (
          <div className="text-center py-12">
            <Database className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">
              No projects found matching your search criteria.
            </p>
            <Button variant="outline" className="mt-4" onClick={onClearSearch}>
              Clear Search
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
