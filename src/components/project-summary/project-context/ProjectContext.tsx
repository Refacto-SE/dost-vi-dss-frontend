"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import { mockProjects } from "@/data";
import { ProjectProposal } from "@/types/recommendation/recommendation.type";

interface ProjectContextType {
  projects: ProjectProposal[];
  selectedProject: ProjectProposal;
  setSelectedProject: (project: ProjectProposal) => void;
  getAnalyzedProjects: () => ProjectProposal[];
  getSuccessRateColor: (rate: number) => string;
  updateProject: (projectId: string, updates: Partial<ProjectProposal>) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const analyzedProjects = mockProjects.filter((p) => p.status === "Analyzed");
  const [projects, setProjects] = useState<ProjectProposal[]>(mockProjects);
  const [selectedProject, setSelectedProject] = useState<ProjectProposal>(
    analyzedProjects[0]
  );

  const getAnalyzedProjects = () => {
    return projects
      .filter((p) => p.status === "Analyzed")
      .sort(
        (a, b) =>
          new Date(b.submissionDate).getTime() -
          new Date(a.submissionDate).getTime()
      );
  };

  const updateProject = (
    projectId: string,
    updates: Partial<ProjectProposal>
  ) => {
    setProjects((prevProjects) =>
      prevProjects.map((project) =>
        project.id === projectId ? { ...project, ...updates } : project
      )
    );

    // Update selected project if it's the one being edited
    if (selectedProject.id === projectId) {
      setSelectedProject((prev) => ({ ...prev, ...updates }));
    }
  };

  // Add implementations for getSuccessRateColor and getStatusColor
  const getSuccessRateColor = (rate: number) => {
    if (rate >= 80) return "bg-green-100 text-green-700 border-green-200";
    if (rate >= 60) return "bg-yellow-100 text-yellow-700 border-yellow-200";
    if (rate >= 40) return "bg-orange-100 text-orange-700 border-orange-200";
    return "bg-red-100 text-red-700 border-red-200";
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
        selectedProject,
        setSelectedProject,
        getAnalyzedProjects,
        updateProject,
        getSuccessRateColor,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProject() {
  const context = useContext(ProjectContext);
  if (context === undefined) {
    throw new Error("useProject must be used within a ProjectProvider");
  }
  return context;
}
