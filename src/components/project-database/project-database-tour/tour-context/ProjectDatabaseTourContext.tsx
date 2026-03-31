"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ProjectDatabaseTour } from "@/components/project-database/project-database-tour/ProjectDatabaseTour";
import { ProjectDatabaseExportTourTooltipSync } from "@/components/project-database/project-database-tour/tooltip-sync/ProjectDatabaseExportTourTooltipSync";
import { ProjectDatabaseRowTourStepsScrollSync } from "@/components/project-database/project-database-tour/tooltip-sync/ProjectDatabaseRowTourStepsScrollSync";

type ProjectDatabaseTourContextValue = {
  activeStepId: string | null;
};

const ProjectDatabaseTourContext =
  createContext<ProjectDatabaseTourContextValue | null>(null);

// Current project-database tour step id for descendants; null if outside provider or no active step.
export function useProjectDatabaseTourActiveStep(): string | null {
  return useContext(ProjectDatabaseTourContext)?.activeStepId ?? null;
}

// Wraps the database page: exposes activeStepId, mounts the tour, and export-tooltip alignment.
export function ProjectDatabaseTourProvider({
  children,
  tourEnabled = true,
}: {
  children: ReactNode;
  /** Run the first-visit tour only when true (e.g. at least one project exists after counts load). */
  tourEnabled?: boolean;
}) {
  const [activeStepId, setActiveStepId] = useState<string | null>(null);
  const value = useMemo(() => ({ activeStepId }), [activeStepId]);
  // Updates active step after the current task so ProductTour-driven changes don’t fight React.
  const syncActiveStepId = useCallback((id: string | null) => {
    queueMicrotask(() => {
      setActiveStepId(id);
    });
  }, []);

  return (
    <ProjectDatabaseTourContext.Provider value={value}>
      {children}
      <ProjectDatabaseExportTourTooltipSync activeStepId={activeStepId} />
      <ProjectDatabaseRowTourStepsScrollSync activeStepId={activeStepId} />
      <ProjectDatabaseTour
        enabled={tourEnabled}
        syncActiveStepId={syncActiveStepId}
      />
    </ProjectDatabaseTourContext.Provider>
  );
}
