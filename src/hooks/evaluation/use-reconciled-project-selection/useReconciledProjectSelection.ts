import { useEffect, useMemo, useRef } from "react";
import { useProjectsMinimal } from "../useProjectsMinimal";
import { useProjectSelection } from "@/stores";
import {
  getFallbackProjectId,
  getReconciledProjectId,
  getSelectionReconcileAction,
} from "../projectSelectionReconcile";

/**
 * Reconciles locally persisted project selection with server state.
 * Ensures selected project ID is always valid for the current project list.
 */
export function useReconciledProjectSelection() {
  const { data: projectsResponse, isLoading: isLoadingProjects } =
    useProjectsMinimal();
  const { selectedProjectId, setSelectedProjectId } = useProjectSelection();
  const lastSelectedAtRef = useRef(0);

  const projects = useMemo(
    () => projectsResponse?.data ?? [],
    [projectsResponse]
  );
  const hasProjects = projects.length > 0;

  const fallbackProjectId = useMemo(
    () => getFallbackProjectId(projects),
    [projects]
  );

  const isSelectedProjectValid = useMemo(() => {
    if (!selectedProjectId) {
      return false;
    }
    return projects.some((project) => project.id === selectedProjectId);
  }, [projects, selectedProjectId]);

  const reconciledProjectId = useMemo(
    () =>
      getReconciledProjectId({
        selectedProjectId,
        isSelectedProjectValid,
        hasProjects,
        fallbackProjectId,
      }),
    [fallbackProjectId, hasProjects, isSelectedProjectValid, selectedProjectId]
  );

  useEffect(() => {
    if (selectedProjectId) {
      lastSelectedAtRef.current = Date.now();
    }
  }, [selectedProjectId]);

  useEffect(() => {
    const nextSelection = getSelectionReconcileAction({
      isLoadingProjects,
      hasProjects,
      selectedProjectId,
      isSelectedProjectValid,
      fallbackProjectId,
      lastSelectedAt: lastSelectedAtRef.current,
      now: Date.now(),
    });

    if (nextSelection !== undefined) {
      setSelectedProjectId(nextSelection);
    }
  }, [
    fallbackProjectId,
    hasProjects,
    isLoadingProjects,
    isSelectedProjectValid,
    selectedProjectId,
    setSelectedProjectId,
  ]);

  return {
    projects,
    hasProjects,
    isLoadingProjects,
    reconciledProjectId,
  };
}
