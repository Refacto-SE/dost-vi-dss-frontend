import type { User, CreateUser, UiUserStatus } from "@/types/user-management";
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

export const toUiUser = (user: CreateUser): User => {
  const firstName = user.firstName?.trim();
  const lastName = user.lastName?.trim();
  const fallbackName = [firstName, lastName].filter(Boolean).join(" ").trim();

  return {
    id: String(user.id),
    name: user.name?.trim() || fallbackName || user.email,
    email: user.email,
    role:
      user.role?.toUpperCase() === "ADMIN" ? "admin" : ("evaluator" as const),
    status: mapApiStatusToUi(user.status),
    evaluations:
      user.evaluation_count ?? user.evaluations ?? user.evaluationsCount ?? 0,
    created_at: user.created_at ?? undefined,
    office: user.office ?? user.department ?? "",
    position: user.position ?? "",
  };
};

function mapApiStatusToUi(raw: string | undefined | null): UiUserStatus {
  const s = raw?.toUpperCase() ?? "";
  if (s === "ACTIVE") return "active";
  if (s === "DEACTIVATED") return "deactivated";
  if (s === "PENDING" || s === "PENDING_VERIFICATION")
    return "pending-verification";
  if (s === "EXPIRED" || s === "UNVERIFIED") return "unverified";
  return "deactivated";
}

// Generate page numbers with ellipsis for pagination
export function generatePaginationItems(
  currentPage: number,
  totalPages: number
): (number | "ellipsis")[] {
  const items: (number | "ellipsis")[] = [];
  const delta = 1;

  if (totalPages <= 7) {
    // Show all pages if total is 7 or less
    for (let i = 1; i <= totalPages; i++) {
      items.push(i);
    }
  } else {
    // Always show first page
    items.push(1);

    // Calculate range around current page
    const rangeStart = Math.max(2, currentPage - delta);
    const rangeEnd = Math.min(totalPages - 1, currentPage + delta);

    // Add ellipsis after first page if needed
    if (rangeStart > 2) {
      items.push("ellipsis");
    }

    // Add pages around current page
    for (let i = rangeStart; i <= rangeEnd; i++) {
      items.push(i);
    }

    // Add ellipsis before last page if needed
    if (rangeEnd < totalPages - 1) {
      items.push("ellipsis");
    }

    // Always show last page
    items.push(totalPages);
  }

  return items;
}

export function toTitleCase(text: string): string {
  return text
    .toLowerCase()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function validateEmail(email: string): {
  isValid: boolean;
  errorMessage?: string;
} {
  const trimmedEmail = email.trim();

  // Basic required check
  if (!trimmedEmail) {
    return { isValid: false, errorMessage: "Email is required" };
  }

  // Simple and reliable email regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!emailRegex.test(trimmedEmail)) {
    return {
      isValid: false,
      errorMessage: "Please enter a valid email address",
    };
  }

  return { isValid: true };
}
