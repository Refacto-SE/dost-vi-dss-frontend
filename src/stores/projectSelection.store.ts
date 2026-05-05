import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { ProjectMinimal } from "@/types/evaluation";

interface ProjectSelectionState {
  selectedProjectId: string | null;
  recentProjects: ProjectMinimal[];
  setSelectedProjectId: (projectId: string | null) => void;
  addRecentProject: (project: ProjectMinimal) => void;
  removeRecentProject: (projectId: string) => void;
  clearSelection: () => void;
}

/**
 * Zustand store for managing selected project across Prediction and Recommendations pages
 * Persisted to localStorage to survive page refreshes
 */
export const useProjectSelection = create<ProjectSelectionState>()(
  persist(
    (set) => ({
      selectedProjectId: null,
      recentProjects: [],
      setSelectedProjectId: (projectId) =>
        set({ selectedProjectId: projectId }),
      addRecentProject: (project) =>
        set((state) => {
          const nextRecentProjects = [
            project,
            ...state.recentProjects.filter(
              (recentProject) => recentProject.id !== project.id
            ),
          ].slice(0, 3);

          return { recentProjects: nextRecentProjects };
        }),
      removeRecentProject: (projectId) =>
        set((state) => {
          const nextRecentProjects = state.recentProjects.filter(
            (project) => project.id !== projectId
          );

          if (nextRecentProjects.length === state.recentProjects.length) {
            return state;
          }

          return { recentProjects: nextRecentProjects };
        }),
      clearSelection: () =>
        set({ selectedProjectId: null, recentProjects: [] }),
    }),
    {
      name: "project-selection-storage",
    }
  )
);
