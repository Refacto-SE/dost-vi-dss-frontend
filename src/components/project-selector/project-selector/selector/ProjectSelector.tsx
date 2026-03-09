"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectSelectDropdown } from "@/components/project-selector/project-selector/selector-dropdown/ProjectSelectDropdown";
import { ProjectMinimal } from "@/types/evaluation";

interface ProjectSelectorProps {
  projects: ProjectMinimal[];
  isLoadingProjects: boolean;
}

/**
 * ProjectSelector - Dropdown for selecting projects
 * Only shown when projects exist - parent handles loading/empty states
 */
export function ProjectSelector({
  projects,
  isLoadingProjects,
}: ProjectSelectorProps) {
  return (
    <Card className="bg-linear-to-r from-blue-50 to-red-50 border-blue/20 animate-in fade-in-50 duration-300">
      <CardContent className="p-6">
        <ProjectSelectDropdown
          projects={projects}
          isLoadingProjects={isLoadingProjects}
        />
      </CardContent>
    </Card>
  );
}
