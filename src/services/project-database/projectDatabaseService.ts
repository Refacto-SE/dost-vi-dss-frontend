import {
  CreateProjectParams,
  GetProjectsParams,
  GetProjectsResponse,
  ProjectListItem,
  Project,
  ProjectClassification,
  UpdateProjectClassificationParams,
} from "@/types/project-database";
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";

function formatPhpCurrency(value: number): string {
  try {
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `₱${Math.round(value).toLocaleString()}`;
  }
}

function formatDate(value?: string): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

function classificationFromStatus(status?: string): ProjectClassification {
  const s = (status ?? "").toUpperCase();
  if (s.includes("TERMINAT")) return "terminated";
  if (s.includes("WITHDRAW")) return "withdrawn";
  if (s.includes("GRADUATE")) return "graduated";
  return "ongoing";
}

function riskLabelFromScore(score: number): string {
  if (score >= 70) return "Predicted Successful";
  if (score >= 40) return "Moderate Risk";
  return "At Risk";
}

function mapProjectToUi(project: ProjectListItem): Project {
  const successRate =
    typeof project.overall_success_score === "number"
      ? project.overall_success_score
      : 0;

  return {
    id: project.id,
    title: project.project_title ?? "",
    company: project.proponent?.name ?? "",
    sector: project.sector ?? "",
    status: riskLabelFromScore(successRate),
    successRate,
    lastUpdated: formatDate(project.created_at),
    budget:
      typeof project.budget === "number"
        ? formatPhpCurrency(project.budget)
        : "",
    classification: classificationFromStatus(project.status),
  };
}

export const projectService = {
  // fetch all projects
  getProjects: async (
    params?: GetProjectsParams
  ): Promise<GetProjectsResponse> => {
    const response = await api.get<unknown>(API_ROUTES.PROJECT.LIST, {
      params,
    });

    // Backend may return either a paginated object or a raw array.
    const data = response.data as unknown;
    if (Array.isArray(data)) {
      const mapped = (data as ProjectListItem[]).map(mapProjectToUi);
      return {
        data: mapped,
        total: mapped.length,
        page: 1,
        limit: mapped.length,
      };
    }

    // If backend returns a paginated object, map the list if present.
    const paginated = data as Partial<GetProjectsResponse> & {
      data?: ProjectListItem[];
    };
    if (Array.isArray(paginated.data)) {
      const mapped = paginated.data.map(mapProjectToUi);
      return {
        data: mapped,
        total:
          typeof paginated.total === "number" ? paginated.total : mapped.length,
        page: typeof paginated.page === "number" ? paginated.page : 1,
        limit:
          typeof paginated.limit === "number" ? paginated.limit : mapped.length,
      };
    }

    return data as GetProjectsResponse;
  },

  // fetch single project by id
  getProjectById: async (id: string): Promise<Project> => {
    const response = await api.get<ProjectListItem>(
      API_ROUTES.PROJECT.BY_ID(String(id))
    );
    return mapProjectToUi(response.data);
  },

  // update project classification
  updateProjectClassification: async ({
    projectId,
    classification,
  }: UpdateProjectClassificationParams): Promise<Project> => {
    // Backend uses a dedicated endpoint for status updates.
    const statusMap: Record<ProjectClassification, string> = {
      ongoing: "INPROGRESS",
      graduated: "GRADUATED",
      terminated: "TERMINATED",
      withdrawn: "WITHDRAWN",
    };

    const response = await api.patch<ProjectListItem>(
      API_ROUTES.PROJECT.UPDATE_STATUS(String(projectId)),
      { status: statusMap[classification] }
    );
    return mapProjectToUi(response.data);
  },

  // update project details
  updateProject: async (
    id: string,
    params: Partial<CreateProjectParams>
  ): Promise<Project> => {
    // Map UI-ish fields into backend field names where applicable.
    const backendPayload: Record<string, unknown> = { ...params };
    if ("title" in backendPayload) {
      backendPayload.project_title = backendPayload.title;
      delete backendPayload.title;
    }
    if ("successRate" in backendPayload) {
      backendPayload.overall_success_score = backendPayload.successRate;
      delete backendPayload.successRate;
    }
    if ("lastUpdated" in backendPayload) {
      delete backendPayload.lastUpdated;
    }
    if ("classification" in backendPayload) {
      // Prefer using updateProjectClassification for this; drop to avoid backend validation errors.
      delete backendPayload.classification;
    }

    const response = await api.patch<ProjectListItem>(
      API_ROUTES.PROJECT.UPDATE(String(id)),
      backendPayload
    );
    return mapProjectToUi(response.data);
  },
};
