import { ProjectMinimal } from "../../types/evaluation";

export const SELECTION_RECONCILE_GRACE_MS = 15_000;

function getProjectTimestamp(project: {
  evaluated_at?: string;
  created_at: string;
}) {
  const rawTimestamp = project.evaluated_at ?? project.created_at;
  const parsedTimestamp = Date.parse(rawTimestamp);
  return Number.isNaN(parsedTimestamp) ? 0 : parsedTimestamp;
}

export function getFallbackProjectId(projects: ProjectMinimal[]) {
  if (projects.length === 0) {
    return null;
  }

  const sortedProjects = [...projects].sort(
    (a, b) => getProjectTimestamp(b) - getProjectTimestamp(a)
  );

  return sortedProjects[0]?.id ?? null;
}

export function getReconciledProjectId({
  selectedProjectId,
  isSelectedProjectValid,
  hasProjects,
  fallbackProjectId,
}: {
  selectedProjectId: string | null;
  isSelectedProjectValid: boolean;
  hasProjects: boolean;
  fallbackProjectId: string | null;
}) {
  if (isSelectedProjectValid) {
    return selectedProjectId;
  }
  if (!hasProjects) {
    return null;
  }
  return fallbackProjectId;
}

export function getSelectionReconcileAction({
  isLoadingProjects,
  hasProjects,
  selectedProjectId,
  isSelectedProjectValid,
  fallbackProjectId,
  lastSelectedAt,
  now,
}: {
  isLoadingProjects: boolean;
  hasProjects: boolean;
  selectedProjectId: string | null;
  isSelectedProjectValid: boolean;
  fallbackProjectId: string | null;
  lastSelectedAt: number;
  now: number;
}) {
  if (isLoadingProjects) {
    return undefined;
  }

  const withinGracePeriod = now - lastSelectedAt < SELECTION_RECONCILE_GRACE_MS;

  if (!hasProjects) {
    if (selectedProjectId !== null && !withinGracePeriod) {
      return null;
    }
    return undefined;
  }

  if (!selectedProjectId && fallbackProjectId && !withinGracePeriod) {
    return fallbackProjectId;
  }

  if (!isSelectedProjectValid && fallbackProjectId && !withinGracePeriod) {
    return fallbackProjectId;
  }

  return undefined;
}
