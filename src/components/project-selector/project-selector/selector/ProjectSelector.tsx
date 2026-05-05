"use client";
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectSelectDropdown } from "@/components/project-selector/project-selector/selector-dropdown/ProjectSelectDropdown";
import { ProjectMinimal } from "@/types/evaluation";

interface ProjectSelectorProps {
  recentProjects: ProjectMinimal[];
  latestProjects: ProjectMinimal[];
  isLoadingProjects: boolean;
  variant?: "card" | "plain";
}

/**
 * ProjectSelector - Dropdown for selecting projects
 * Only shown when projects exist - parent handles loading/empty states
 */
export function ProjectSelector({
  recentProjects,
  latestProjects,
  isLoadingProjects,
  variant = "card",
}: ProjectSelectorProps) {
  if (variant === "plain") {
    return (
      <div className="tour-project-selector w-full min-w-0 max-w-full">
        <ProjectSelectDropdown
          recentProjects={recentProjects}
          latestProjects={latestProjects}
          isLoadingProjects={isLoadingProjects}
        />
      </div>
    );
  }

  return (
    <Card
      id="prediction-proj-selector"
      className="tour-project-selector animate-in fade-in-50 border border-slate-200/80 bg-white/85 shadow-sm backdrop-blur-sm duration-300"
    >
      <CardContent className="p-4 sm:p-5 md:p-6">
        <ProjectSelectDropdown
          recentProjects={recentProjects}
          latestProjects={latestProjects}
          isLoadingProjects={isLoadingProjects}
        />
      </CardContent>
    </Card>
  );
}
