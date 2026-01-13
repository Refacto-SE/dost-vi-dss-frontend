"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { project } from "./MockData";

export interface ProjectProposal {
  id: string;
  title: string;
  proponent: string;
  sector: string;
  budget: string;
  duration: string;
  submissionDate: string;
  status: "Under Review" | "Analyzed" | "Approved" | "Rejected";
  successRate: number;
  confidence: number;
  analysisDate?: string;
}

export interface ContributingFactor {
  factor: string;
  score: number;
  category: string;
}

export interface KeyMetrics {
  label: string;
  value: number;
  icon: React.ElementType;
  color: string;
  bgColor: string;
}

export interface AIAnalysisSummary {
  strengths: string;
  areasForAttention: string;
  marketAssessment: string;
}

interface ProjectContextType {
  projects: ProjectProposal[];
  selectedProject: ProjectProposal;
  setSelectedProject: (project: ProjectProposal) => void;
  getAnalyzedProjects: () => ProjectProposal[];
  updateProject: (projectId: string, updates: Partial<ProjectProposal>) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export function ProjectProvider({ children }: { children: ReactNode }) {
  const analyzedProjects = project.filter((p) => p.status === "Analyzed");
  const [projects, setProjects] = useState<ProjectProposal[]>(project);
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

    if (selectedProject.id === projectId) {
      setSelectedProject((prev) => ({ ...prev, ...updates }));
    }
  };

  return (
    <ProjectContext.Provider
      value={{
        projects,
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
