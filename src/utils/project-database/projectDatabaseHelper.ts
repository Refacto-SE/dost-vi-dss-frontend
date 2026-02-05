import React from "react";
import type { ApiResponse } from "@/types/api";

export const DEFAULT_SUCCESS_RATE = 70;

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

// successrate fallback
export function ensureSuccessRate<T extends { overall_success_rate?: number }>(
  item: T
): T & { overall_success_rate: number } {
  return {
    ...item,
    overall_success_rate: item.overall_success_rate ?? DEFAULT_SUCCESS_RATE,
  };
}

export const getSuccessRateColor = (rate: number): string => {
  if (rate >= 70) return "text-green-600";
  if (rate >= 40) return "text-[#FCD116]";
  return "text-[#CE1126]";
};

// formats budget (number or string) as PHP currency with 2 decimal places
export function formatBudget(budget: number | string | undefined): string {
  if (!budget) return "";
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

// Lightweight numeric loader used in summary cards.
export function CountValue({
  value,
  isLoading,
  skeletonClassName,
}: {
  value: number;
  isLoading: boolean;
  skeletonClassName: string;
}) {
  const widthCh = Math.max(String(value).length, 1);

  return React.createElement(
    "span",
    {
      className: "inline-block tabular-nums",
      style: { minWidth: `${widthCh}ch` },
      "aria-live": "polite",
      "aria-busy": isLoading,
    },
    isLoading
      ? React.createElement("span", {
          className: `inline-block rounded-sm animate-pulse ${skeletonClassName}`,
          style: { width: `${widthCh}ch`, height: "1em" },
        })
      : value
  );
}
