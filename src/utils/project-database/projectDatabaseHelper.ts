import type { ApiPaginationMeta, ApiResponse } from "@/types/api";
import type { ProjectStatus } from "@/types/project-database";

// Type guard: Check if response is wrapped with data property
export function isWrappedResponse<T>(body: unknown): body is { data: T } {
  return typeof body === "object" && body !== null && "data" in body;
}

// Type guard: Check if response has error correlation ID
export function isApiErrorResponse(
  body: unknown
): body is { correlationId: string } {
  return typeof body === "object" && body !== null && "correlationId" in body;
}

// unwrapping for array responses
export function unwrapApiResponse<T>(
  body: T[] | { data: T[] } | ApiResponse<T[]>,
  endpoint: string
): T[] {
  if (Array.isArray(body)) {
    return body;
  }

  if (typeof body === "object" && body !== null) {
    const wrappedData = (body as { data?: T[] }).data;
    if (Array.isArray(wrappedData)) {
      return wrappedData;
    }

    const correlationId = (body as { correlationId?: string }).correlationId;
    console.error(`[${endpoint}] Unexpected API response shape`, body);
    throw new Error(
      `Invalid API response for ${endpoint}${
        correlationId ? ` (correlationId: ${correlationId})` : ""
      }`
    );
  }

  throw new Error(`Invalid API response for ${endpoint}`);
}

// unwrapping for single item responses
export function unwrapSingleApiResponse<T>(body: T | { data: T }): T {
  if (isWrappedResponse<T>(body)) {
    return body.data;
  }
  return body as T;
}

// Unwrapping for paginated list responses
export function unwrapPaginatedApiResponse<T>(
  body:
    | T[]
    | { data: T[]; meta?: ApiPaginationMeta }
    | ApiResponse<T[], ApiPaginationMeta>,
  endpoint: string
): { data: T[]; meta: ApiPaginationMeta } {
  if (Array.isArray(body)) {
    const itemCount = body.length;
    return {
      data: body,
      meta: {
        page: 1,
        limit: itemCount || 10,
        itemCount,
        pageCount: itemCount > 0 ? 1 : 0,
        totalCount: itemCount,
        hasPreviousPage: false,
        hasNextPage: false,
      },
    };
  }

  if (typeof body === "object" && body !== null) {
    const wrappedData = (body as { data?: T[] }).data;
    if (Array.isArray(wrappedData)) {
      const fallbackCount = wrappedData.length;
      const fallbackMeta: ApiPaginationMeta = {
        page: 1,
        limit: fallbackCount || 10,
        itemCount: fallbackCount,
        pageCount: fallbackCount > 0 ? 1 : 0,
        totalCount: fallbackCount,
        hasPreviousPage: false,
        hasNextPage: false,
      };

      return {
        data: wrappedData,
        meta: (body as { meta?: ApiPaginationMeta }).meta ?? fallbackMeta,
      };
    }

    const correlationId = (body as { correlationId?: string }).correlationId;
    console.error(
      `[${endpoint}] Unexpected paginated API response shape`,
      body
    );
    throw new Error(
      `Invalid paginated API response for ${endpoint}${
        correlationId ? ` (correlationId: ${correlationId})` : ""
      }`
    );
  }

  throw new Error(`Invalid paginated API response for ${endpoint}`);
}

export const getSuccessRateColor = (rate: number): string => {
  if (rate >= 70) return "text-green-600";
  if (rate >= 40) return "text-accent";
  return "text-destructive";
};

// formats budget (number or string) as PHP currency with 2 decimal places
export function formatBudget(budget: number | string | undefined): string {
  if (!budget) return "";
  if (typeof budget === "string" && /₱|PHP|,/.test(budget)) {
    return budget;
  }
  const numValue = typeof budget === "string" ? parseFloat(budget) : budget;
  if (isNaN(numValue)) return "";
  return new Intl.NumberFormat("en-PH", {
    style: "currency",
    currency: "PHP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numValue);
}

// formats a date string to a readable format (e.g., Jan 31, 2026).
export function formatDate(value?: string): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

// formats a date string to a time format (e.g., 12:30 PM).
export function formatTime(value?: string): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export const STATUSES_REQUIRING_REPAYMENT_RATE: ProjectStatus[] = [
  "GRADUATED",
  "TERMINATED",
  "WITHDRAWN",
];

export function formatStatusLabel(status: ProjectStatus): string {
  switch (status) {
    case "GRADUATED":
      return "Graduated";
    case "TERMINATED":
      return "Terminated";
    case "WITHDRAWN":
      return "Withdrawn";
    case "INPROGRESS":
      return "In Progress";
  }
  const exhaustiveCheck: never = status;
  return exhaustiveCheck;
}

export function isValidRepaymentRateInput(value: string): boolean {
  const numericValue = Number(value);
  return (
    value.trim() !== "" &&
    Number.isFinite(numericValue) &&
    numericValue >= 0 &&
    numericValue <= 100
  );
}
