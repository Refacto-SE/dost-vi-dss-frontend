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

// checks if a value is a non-null object
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// unwraps API envelope data
function unwrapEnvelopeData<T>(value: unknown): T | undefined {
  if (!isRecord(value)) return undefined;
  return value.data as T | undefined;
}

// formats a number as PHP currency (₱)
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

// formats a date string to a readable format (e.g., Jan 31, 2026).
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

// maps a raw ProjectListItem from the backend to a UI-friendly Project object.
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

// fetch all projects
export const projectService = {
  getProjects: async (
    params?: GetProjectsParams
  ): Promise<GetProjectsResponse> => {
    const response = await api.get<unknown>(API_ROUTES.PROJECT.LIST, {
      params,
    });

    const body = response.data as unknown;

    // Supports: array response or standardized envelope { data: [...] }.
    const unwrapped = unwrapEnvelopeData<unknown>(body);
    const list = Array.isArray(body)
      ? (body as ProjectListItem[])
      : Array.isArray(unwrapped)
        ? (unwrapped as ProjectListItem[])
        : [];

    const mapped = list.map(mapProjectToUi);
    return {
      data: mapped,
    };
  },

  // fetch single project by id
  getProjectById: async (id: string): Promise<Project> => {
    const response = await api.get<unknown>(
      API_ROUTES.PROJECT.BY_ID(String(id))
    );
    const body = response.data as unknown;
    const unwrapped = unwrapEnvelopeData<ProjectListItem>(body);
    const item = unwrapped ?? (body as ProjectListItem);
    return mapProjectToUi(item);
  },

  // update project classification
  updateProjectClassification: async ({
    projectId,
    classification,
  }: UpdateProjectClassificationParams): Promise<Project> => {
    const statusMap: Record<ProjectClassification, string> = {
      ongoing: "INPROGRESS",
      graduated: "GRADUATED",
      terminated: "TERMINATED",
      withdrawn: "WITHDRAWN",
    };

    const response = await api.patch<unknown>(
      API_ROUTES.PROJECT.UPDATE_STATUS(String(projectId)),
      { status: statusMap[classification] }
    );
    const body = response.data as unknown;
    const unwrapped = unwrapEnvelopeData<ProjectListItem>(body);
    const item = unwrapped ?? (body as ProjectListItem);
    return mapProjectToUi(item);
  },

  // update project details
  updateProject: async (
    id: string,
    params: Partial<CreateProjectParams>
  ): Promise<Project> => {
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
      delete backendPayload.classification;
    }

    const response = await api.patch<unknown>(
      API_ROUTES.PROJECT.UPDATE(String(id)),
      backendPayload
    );

    const body = response.data as unknown;
    const unwrapped = unwrapEnvelopeData<ProjectListItem>(body);
    const item = unwrapped ?? (body as ProjectListItem);
    return mapProjectToUi(item);
  },
};
