import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ProjectSelectionState {
  selectedProjectId: string | null;
  setSelectedProjectId: (projectId: string | null) => void;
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
      setSelectedProjectId: (projectId) =>
        set({ selectedProjectId: projectId }),
      clearSelection: () => set({ selectedProjectId: null }),
    }),
    {
      name: "project-selection-storage",
    }
  )
);
