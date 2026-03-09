import { ProjectStatus } from "@/types/project-database/project.type";
import { GetProjectsParams } from "@/types/project-database";

/**
 * Build query string from current URL params and new param updates
 */
export function createQueryString(
  currentSearchParams: URLSearchParams | { toString(): string },
  updates: Record<string, string | number | null>
): string {
  const newParams = new URLSearchParams(currentSearchParams.toString());

  for (const [key, value] of Object.entries(updates)) {
    if (value === null || value === undefined || value === "") {
      newParams.delete(key);
    } else {
      newParams.set(key, String(value));
    }
  }

  return newParams.toString();
}

/**
 * Build API params for fetching projects with filters
 */
export function buildListParams(
  currentPage: number,
  pageLimit: number,
  normalizedSearchTerm: string,
  statusFilter: ProjectStatus | null
): GetProjectsParams {
  return {
    page: currentPage,
    limit: pageLimit,
    search: normalizedSearchTerm || undefined,
    status: statusFilter || undefined,
  };
}
