"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { ProjectProposal, ProjectContextType } from "@/types/prediction";
import { useProjects } from "@/hooks/prediction/usePred";

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

//fallback empty project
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
  overall_success_score: 0,
  sector: "",
  status: "Under Review",
  last_updated: "",
  confidence: 0,
};

export function ProjectProvider({ children }: { children: ReactNode }) {
  const { data: projects = [] } = useProjects();
  const [selectedProject, setSelectedProject] = useState<ProjectProposal>(
    projects.length > 0
      ? [...projects].sort(
          (a, b) =>
            new Date(b.evaluation_date).getTime() -
            new Date(a.evaluation_date).getTime()
        )[0]
      : emptyProject
  );

  const activeProject: ProjectProposal = {
    project_id: selectedProject.project_id,
    project_title: selectedProject.project_title,
    proponent: selectedProject.proponent,
    evaluation_date: selectedProject.evaluation_date,
    budget: selectedProject.budget,
    duration_months: selectedProject.duration_months,
    overall_success_score: selectedProject.overall_success_score,
    sector: selectedProject.sector,
    status: selectedProject.status,
    last_updated: selectedProject.last_updated,
    confidence: selectedProject.confidence,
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
        projects,
        selectedProject,
        setSelectedProject,
        updateProject,
        activeProject,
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
