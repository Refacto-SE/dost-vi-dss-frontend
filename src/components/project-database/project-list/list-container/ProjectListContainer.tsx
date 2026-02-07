"use client";

import React from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import type {
  ProjectListItem,
  ProjectStatus,
} from "@/types/project-database/project.type";
import { ProjectList } from "../list/ProjectList";
import { projectKeys } from "@/hooks/project-database";
import { projectService } from "@/services/project-database";

interface ProjectListContainerProps {
  searchTerm: string;
  onClassificationSelect: (
    projectId: string,
    projectTitle: string,
    newClassification: ProjectStatus
  ) => void;
  onNavigate: (page: string) => void;
  onClearSearch: () => void;
}

export function ProjectListContainer({
  searchTerm,
  onClassificationSelect,
  onNavigate,
  onClearSearch,
}: ProjectListContainerProps) {
  // Use suspenseQuery to fetch data - will suspend if data not available
  const { data: allProjects } = useSuspenseQuery({
    queryKey: projectKeys.list(),
    queryFn: () => projectService.getProjects(),
  });

  // Filter projects based on search term
  const filteredProjects = React.useMemo(() => {
    const projects = allProjects ?? [];
    const term = searchTerm.trim().toLowerCase();
    if (!term) return projects;
    return projects.filter(
      (project: ProjectListItem) =>
        (project.project_title?.toLowerCase().includes(term) ?? false) ||
        (project.proponent?.name?.toLowerCase().includes(term) ?? false) ||
        (project.sector?.toLowerCase().includes(term) ?? false)
    );
  }, [allProjects, searchTerm]);

  return (
    <ProjectList
      projects={filteredProjects}
      totalProjectsCount={allProjects?.length ?? 0}
      hasSearchTerm={searchTerm.trim().length > 0}
      onClassificationSelect={onClassificationSelect}
      onNavigate={onNavigate}
      onClearSearch={onClearSearch}
    />
  );
}
