import { useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useProjectsMinimal } from "../useProjectsMinimal";
import { useEvaluationDetails } from "../useEvaluationDetails";
import { useProjectSelection } from "@/stores";
import { ProjectMinimal } from "@/types/evaluation";
import { getErrorStatusCode } from "@/lib/errors";
import {
  getFallbackProjectId,
  getHydrationRecoverySelection,
  getReconciledProjectId,
  getSelectionReconcileAction,
} from "../projectSelectionReconcile";

function areSameProjectMinimal(left: ProjectMinimal, right: ProjectMinimal) {
  return (
    left.id === right.id &&
    left.project_title === right.project_title &&
    left.proponent_name === right.proponent_name &&
    left.created_at === right.created_at &&
    left.evaluated_at === right.evaluated_at &&
    left.overall_success_rate === right.overall_success_rate &&
    left.overall_confidence === right.overall_confidence &&
    left.sector === right.sector
  );
}

/**
 * Reconciles locally persisted project selection with server state.
 * Preserves explicit project selection (including non-minimal-list IDs),
 * while hydrating dropdown options and syncing selection with URL params.
 */
export function useReconciledProjectSelection() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { data: projectsResponse, isLoading: isLoadingProjects } =
    useProjectsMinimal();
  const {
    selectedProjectId,
    setSelectedProjectId,
    recentProjects,
    addRecentProject,
    removeRecentProject,
  } = useProjectSelection();
  const lastSelectedAtRef = useRef(0);
  const hasInitializedFromUrlRef = useRef(false);
  const lastRecoverySourceIdRef = useRef<string | null>(null);
  const projectIdFromUrl = searchParams.get("projectId");

  const baseProjects = useMemo(
    () => projectsResponse?.data ?? [],
    [projectsResponse]
  );

  const recentProjectIds = useMemo(
    () => new Set(recentProjects.map((project) => project.id)),
    [recentProjects]
  );

  const latestProjects = useMemo(
    () => baseProjects.filter((project) => !recentProjectIds.has(project.id)),
    [baseProjects, recentProjectIds]
  );

  const isSelectedProjectInBaseList = useMemo(() => {
    if (!selectedProjectId) {
      return false;
    }
    return baseProjects.some((project) => project.id === selectedProjectId);
  }, [baseProjects, selectedProjectId]);

  const shouldHydrateSelectedProject =
    !!selectedProjectId && !isSelectedProjectInBaseList;

  const {
    data: selectedProjectEvaluationResponse,
    error: selectedProjectEvaluationError,
  } = useEvaluationDetails(selectedProjectId, shouldHydrateSelectedProject);

  const selectedProjectHydrationErrorStatus = useMemo(
    () => getErrorStatusCode(selectedProjectEvaluationError),
    [selectedProjectEvaluationError]
  );

  const hydratedSelectedProject = useMemo<ProjectMinimal | null>(() => {
    const evaluation = selectedProjectEvaluationResponse?.data;
    if (!evaluation || !selectedProjectId) {
      return null;
    }

    return {
      id: evaluation.project_id,
      project_title: evaluation.project_title || "Untitled Project",
      proponent_name: evaluation.proponent?.name || "Unknown Proponent",
      overall_success_rate: evaluation.meta_evaluation?.overall_success_rate,
      overall_confidence: evaluation.meta_evaluation?.overall_confidence,
      created_at: evaluation.evaluated_at,
      evaluated_at: evaluation.evaluated_at,
      sector: evaluation.sector,
    };
  }, [selectedProjectEvaluationResponse, selectedProjectId]);

  const selectedProjectForRecentHistory = useMemo(
    () =>
      hydratedSelectedProject ??
      baseProjects.find((project) => project.id === selectedProjectId) ??
      null,
    [baseProjects, hydratedSelectedProject, selectedProjectId]
  );

  const hasProjects = baseProjects.length > 0;

  const fallbackProjectId = useMemo(
    () => getFallbackProjectId(baseProjects),
    [baseProjects]
  );

  const reconciledProjectId = useMemo(
    () =>
      getReconciledProjectId({
        selectedProjectId,
        hasProjects,
        fallbackProjectId,
      }),
    [fallbackProjectId, hasProjects, selectedProjectId]
  );

  useEffect(() => {
    if (selectedProjectId) {
      lastSelectedAtRef.current = Date.now();
    }
  }, [selectedProjectId]);

  useEffect(() => {
    if (!hasInitializedFromUrlRef.current) {
      hasInitializedFromUrlRef.current = true;

      if (projectIdFromUrl && projectIdFromUrl !== selectedProjectId) {
        setSelectedProjectId(projectIdFromUrl);
        return;
      }
    }

    if (!reconciledProjectId) {
      // No reconciled selection: remove stale projectId from URL so a refresh
      // doesn't re-seed the store with a deleted/invalid project ID.
      if (!projectIdFromUrl) {
        return;
      }
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("projectId");
      const query = nextParams.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
      return;
    }

    if (projectIdFromUrl === reconciledProjectId) {
      return;
    }

    const nextParams = new URLSearchParams(searchParams.toString());
    nextParams.set("projectId", reconciledProjectId);

    router.replace(`${pathname}?${nextParams.toString()}`, { scroll: false });
  }, [
    pathname,
    projectIdFromUrl,
    reconciledProjectId,
    router,
    searchParams,
    selectedProjectId,
    setSelectedProjectId,
  ]);

  useEffect(() => {
    const nextSelection = getSelectionReconcileAction({
      isLoadingProjects,
      hasProjects,
      selectedProjectId,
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
    selectedProjectId,
    setSelectedProjectId,
  ]);

  useEffect(() => {
    if (!selectedProjectId || !selectedProjectForRecentHistory) {
      return;
    }

    if (
      recentProjects[0] &&
      areSameProjectMinimal(recentProjects[0], selectedProjectForRecentHistory)
    ) {
      return;
    }

    addRecentProject(selectedProjectForRecentHistory);
  }, [
    addRecentProject,
    recentProjects,
    selectedProjectForRecentHistory,
    selectedProjectId,
  ]);

  useEffect(() => {
    const recoverySelection = getHydrationRecoverySelection({
      shouldHydrateSelectedProject,
      hydrationErrorStatus: selectedProjectHydrationErrorStatus,
      fallbackProjectId,
    });

    if (
      recoverySelection !== undefined &&
      recoverySelection !== selectedProjectId
    ) {
      if (
        selectedProjectHydrationErrorStatus === 404 &&
        selectedProjectId &&
        lastRecoverySourceIdRef.current !== selectedProjectId
      ) {
        toast.info(
          recoverySelection
            ? `Project "${selectedProjectId}" was not found. We switched to the latest available project.`
            : `Project "${selectedProjectId}" was not found and there are no projects available right now.`
        );
        removeRecentProject(selectedProjectId);
        lastRecoverySourceIdRef.current = selectedProjectId;
      }

      setSelectedProjectId(recoverySelection);
    }
  }, [
    fallbackProjectId,
    selectedProjectHydrationErrorStatus,
    selectedProjectId,
    setSelectedProjectId,
    shouldHydrateSelectedProject,
  ]);

  return {
    recentProjects,
    latestProjects,
    hasProjects,
    isLoadingProjects,
    reconciledProjectId,
  };
}
