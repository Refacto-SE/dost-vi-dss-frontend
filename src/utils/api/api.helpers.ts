import { InternalAxiosRequestConfig } from "axios";
import { logger } from "@/lib/logger";
import { AUTH_ENDPOINTS } from "@/constant/api";
import { RetryConfig } from "@/types/api";

export function isAuthEndpoint(url?: string): boolean {
  if (!url) return false;
  const pathname = url.startsWith("http") ? new URL(url).pathname : url;
  return AUTH_ENDPOINTS.some((endpoint) => pathname === endpoint);
}

export function logRequestError(
  status: number,
  method: string | undefined,
  url: string | undefined
): void {
  logger.httpError(status, method, url);
}

export function redirectToLogin(): void {
  if (typeof window !== "undefined") {
    window.location.href = "/login";
  }
}

export function shouldRetryRequest(
  status: number | undefined,
  request: RetryConfig | undefined,
  refreshTokenFn: (() => Promise<string>) | null,
  isAuthEndpoint: (url?: string) => boolean
): boolean {
  return (
    status === 401 &&
    !!request &&
    !request._retry &&
    !!refreshTokenFn &&
    !isAuthEndpoint(request.url)
  );
}

export function updateRequestWithToken(
  request: InternalAxiosRequestConfig,
  token: string
): void {
  if (request.headers) {
    request.headers.Authorization = `Bearer ${token}`;
  }
}
