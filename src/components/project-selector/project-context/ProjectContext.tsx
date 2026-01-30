"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { ProjectProposal, ProjectContextType } from "@/types/prediction";
import { useProjects } from "@/hooks/prediction/usePred";

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

const emptyProject: ProjectProposal = {
  project_id: "",
  project_title: "",
  proponent: {
    id: "",
    name: "",
    address: "",
    email: "",
    contact_number: "",
  },
  evaluation_date: "",
  budget: "",
  duration_months: "",
  predicted_success_rate: 0,
  sector: "",
  status: "Under Review",
  last_updated: "",
  confidence: 0,
};

export function ProjectProvider({ children }: { children: ReactNode }) {
  const { data: fetchedProjects = [] } = useProjects();
  const [selectedProject, setSelectedProject] =
    useState<ProjectProposal>(emptyProject);

  const getAnalyzedProjects = () => {
    return fetchedProjects
      .filter((p) => p.status === "Analyzed")
      .sort(
        (a, b) =>
          new Date(b.evaluation_date).getTime() -
          new Date(a.evaluation_date).getTime()
      );
  };

  const updateProject = (
    projectId: string,
    updates: Partial<ProjectProposal>
  ) => {
    setSelectedProject((prev) =>
      prev && prev.project_id === projectId ? { ...prev, ...updates } : prev
    );
  };

  return (
    <ProjectContext.Provider
      value={{
        projects: fetchedProjects,
        selectedProject,
        setSelectedProject,
        getAnalyzedProjects,
        updateProject,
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
