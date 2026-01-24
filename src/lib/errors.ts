import { AxiosError } from "axios";

export class AuthError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number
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

export function getErrorMessage(error: unknown): string {
  if (error instanceof AuthError || error instanceof ValidationError) {
    return error.message;
  }

  if (error instanceof NetworkError) {
    return "Unable to connect to the server. Please check your connection.";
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

export function getErrorStatusCode(error: unknown): number | null {
  if (error instanceof AuthError) {
    return error.statusCode ?? null;
  }

  if (error instanceof AxiosError) {
    return error.response?.status ?? null;
  }

  return null;
}
