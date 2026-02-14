import { useEffect, useMemo, useRef } from "react";
import { useProjectsMinimal } from "./useProjectsMinimal";
import { useProjectSelection } from "@/stores";

function getProjectTimestamp(project: {
  evaluated_at?: string;
  created_at: string;
}) {
  const rawTimestamp = project.evaluated_at ?? project.created_at;
  const parsedTimestamp = Date.parse(rawTimestamp);
  return Number.isNaN(parsedTimestamp) ? 0 : parsedTimestamp;
}

/**
 * Reconciles locally persisted project selection with server state.
 * Ensures selected project ID is always valid for the current project list.
 */
export function useReconciledProjectSelection() {
  const SELECTION_RECONCILE_GRACE_MS = 15_000;
  const { data: projectsResponse, isLoading: isLoadingProjects } =
    useProjectsMinimal();
  const { selectedProjectId, setSelectedProjectId } = useProjectSelection();
  const lastSelectedAtRef = useRef(0);

  const projects = useMemo(
    () => projectsResponse?.data ?? [],
    [projectsResponse]
  );
  const hasProjects = projects.length > 0;

  const fallbackProjectId = useMemo(() => {
    if (!hasProjects) {
      return null;
    }

    const sortedProjects = [...projects].sort(
      (a, b) => getProjectTimestamp(b) - getProjectTimestamp(a)
    );

    return sortedProjects[0]?.id ?? null;
  }, [hasProjects, projects]);

  const isSelectedProjectValid = useMemo(() => {
    if (!selectedProjectId) {
      return false;
    }
    return projects.some((project) => project.id === selectedProjectId);
  }, [projects, selectedProjectId]);

  const reconciledProjectId = useMemo(() => {
    if (selectedProjectId) {
      return selectedProjectId;
    }
    if (!hasProjects) {
      return null;
    }
    return fallbackProjectId;
  }, [fallbackProjectId, hasProjects, selectedProjectId]);

  useEffect(() => {
    if (selectedProjectId) {
      lastSelectedAtRef.current = Date.now();
    }
  }, [selectedProjectId]);

  useEffect(() => {
    if (isLoadingProjects) {
      return;
    }

    const withinGracePeriod =
      Date.now() - lastSelectedAtRef.current < SELECTION_RECONCILE_GRACE_MS;

    if (!hasProjects) {
      if (selectedProjectId !== null && !withinGracePeriod) {
        setSelectedProjectId(null);
      }
      return;
    }

    if (!selectedProjectId && fallbackProjectId) {
      setSelectedProjectId(fallbackProjectId);
      return;
    }

    if (!isSelectedProjectValid && fallbackProjectId && !withinGracePeriod) {
      setSelectedProjectId(fallbackProjectId);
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
