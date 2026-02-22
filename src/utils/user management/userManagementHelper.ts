import type { User, BackendUser } from "@/types/user-management";
import type { ApiResponse } from "@/types/api";

// Type guard: Check if response is wrapped with data property
function isWrappedResponse<T>(body: unknown): body is { data: T } {
  return typeof body === "object" && body !== null && "data" in body;
}

// Unwrapping for array responses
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

// Unwrapping for single item responses
export function unwrapSingleApiResponse<T>(body: T | { data: T }): T {
  if (isWrappedResponse<T>(body)) {
    return body.data;
  }
  return body as T;
}

export const toUiUser = (user: BackendUser): User => {
  const firstName = user.firstName?.trim();
  const lastName = user.lastName?.trim();
  const fallbackName = [firstName, lastName].filter(Boolean).join(" ").trim();

  return {
    id: String(user.id),
    name: user.name?.trim() || fallbackName || user.email,
    email: user.email,
    role:
      user.role?.toUpperCase() === "ADMIN" ? "admin" : ("evaluator" as const),
    status:
      user.status?.toUpperCase() === "ACTIVE"
        ? "active"
        : user.status?.toUpperCase() === "SUSPENDED"
          ? "suspended"
          : ("inactive" as const),
    evaluations:
      user.evaluation_count ?? user.evaluations ?? user.evaluationsCount ?? 0,
    office: user.office ?? user.department ?? "",
    position: user.position ?? "",
  };
};
