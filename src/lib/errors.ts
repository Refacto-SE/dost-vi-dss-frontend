import { AxiosError } from "axios";
import { ApiResponse } from "@/types/api";

export class AuthError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number,
    public correlationId?: string
  ) {
    super(message);
    this.name = "AuthError";
  }
}

export class NetworkError extends Error {
  constructor(message: string = "Network error occurred") {
    super(message);
    this.name = "NetworkError";
  }
}

export class ValidationError extends Error {
  constructor(
    message: string,
    public field?: string
  ) {
    super(message);
    this.name = "ValidationError";
  }
}

/**
 * Robust type guard to check if an object is an ApiResponse envelope.
 * Checks for all required ApiResponse properties to prevent false positives.
 */
function isApiResponse(error: unknown): error is ApiResponse<null> {
  if (typeof error !== "object" || error === null) {
    return false;
  }

  const obj = error as Record<string, unknown>;
  return (
    typeof obj.success === "boolean" &&
    typeof obj.statusCode === "number" &&
    typeof obj.message === "string" &&
    typeof obj.correlationId === "string" &&
    typeof obj.timestamp === "string" &&
    typeof obj.path === "string"
  );
}

/**
 * Enhanced to handle both AxiosError and our Standard ApiResponse envelope
 */
export function getErrorMessage(error: unknown): string {
  if (error instanceof AuthError || error instanceof ValidationError) {
    return error.message;
  }

  if (error instanceof NetworkError) {
    return "Unable to connect to the server. Please check your connection.";
  }

  if (isApiResponse(error)) {
    return error.message;
  }

  if (error instanceof AxiosError) {
    const message = error.response?.data?.message;
    if (typeof message === "string") return message;
    return "An error occurred. Please try again.";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "An unexpected error occurred";
}

/**
 * Extracts the correlationId so it can be shown in the UI/Toasts
 */
export function getErrorCorrelationId(error: unknown): string | null {
  if (isApiResponse(error)) {
    return error.correlationId;
  }

  if (error instanceof AxiosError) {
    return error.response?.data?.correlationId ?? null;
  }

  return null;
}

export function getErrorStatusCode(error: unknown): number | null {
  if (error instanceof AuthError) {
    return error.statusCode ?? null;
  }

  if (isApiResponse(error)) {
    return error.statusCode;
  }

  if (error instanceof AxiosError) {
    return error.response?.status ?? null;
  }

  return null;
}
