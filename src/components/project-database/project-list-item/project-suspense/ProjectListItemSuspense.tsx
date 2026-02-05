"use client";

import React from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import type { ProjectStatus } from "@/types/project-database";
import { projectKeys } from "@/hooks/project-database/useProjects";
import { projectService } from "@/services/project-database";
import { ProjectListItemComponent } from "../ProjectListItem";

interface ProjectListItemSuspenseProps {
  projectId: string;
  onClassificationSelect: (
    projectId: string,
    projectTitle: string,
    newClassification: ProjectStatus
  ) => void;
  onNavigate: (page: string) => void;
}

export function ProjectListItemSuspense({
  projectId,
  onClassificationSelect,
  onNavigate,
}: ProjectListItemSuspenseProps) {
  const { data: project } = useSuspenseQuery({
    queryKey: projectKeys.detail(projectId),
    queryFn: () => projectService.getProjectById(projectId),
  });

  return (
    <ProjectListItemComponent
      project={project}
      onClassificationSelect={onClassificationSelect}
      onNavigate={onNavigate}
    />
  );
}
