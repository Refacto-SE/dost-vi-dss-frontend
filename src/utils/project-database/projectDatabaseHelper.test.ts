import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  formatBudget,
  formatDate,
  getSuccessRateColor,
  isApiErrorResponse,
  isWrappedResponse,
  unwrapApiResponse,
  unwrapPaginatedApiResponse,
  unwrapSingleApiResponse,
} from "./projectDatabaseHelper";

describe("projectDatabaseHelper", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("detects wrapped responses and api error responses", () => {
    expect(isWrappedResponse({ data: [1, 2, 3] })).toBe(true);
    expect(isWrappedResponse({ items: [1, 2, 3] })).toBe(false);

    expect(isApiErrorResponse({ correlationId: "corr-123" })).toBe(true);
    expect(isApiErrorResponse({ message: "failed" })).toBe(false);
  });

  it("unwraps array responses from raw and wrapped api bodies", () => {
    expect(unwrapApiResponse([{ id: 1 }], "/projects")).toEqual([{ id: 1 }]);
    expect(
      unwrapApiResponse({ data: [{ id: 2 }, { id: 3 }] }, "/projects")
    ).toEqual([{ id: 2 }, { id: 3 }]);
  });

  it("throws a helpful error for invalid array responses", () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const invalidBody = { correlationId: "corr-999" } as unknown as {
      data: { id: string }[];
    };

    expect(() => unwrapApiResponse(invalidBody, "/projects")).toThrow(
      "Invalid API response for /projects (correlationId: corr-999)"
    );

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      "[/projects] Unexpected API response shape",
      { correlationId: "corr-999" }
    );
  });

  it("unwraps single item responses", () => {
    expect(unwrapSingleApiResponse({ data: { id: "1" } })).toEqual({ id: "1" });
    expect(unwrapSingleApiResponse({ id: "2" })).toEqual({ id: "2" });
  });

  it("unwraps paginated responses and builds fallback metadata when needed", () => {
    expect(
      unwrapPaginatedApiResponse([{ id: 1 }, { id: 2 }], "/projects")
    ).toEqual({
      data: [{ id: 1 }, { id: 2 }],
      meta: {
        page: 1,
        limit: 2,
        itemCount: 2,
        pageCount: 1,
        totalCount: 2,
        hasPreviousPage: false,
        hasNextPage: false,
      },
    });

    expect(
      unwrapPaginatedApiResponse(
        {
          data: [{ id: 3 }],
          meta: {
            page: 2,
            limit: 10,
            itemCount: 1,
            pageCount: 3,
            totalCount: 21,
            hasPreviousPage: true,
            hasNextPage: true,
          },
        },
        "/projects"
      )
    ).toEqual({
      data: [{ id: 3 }],
      meta: {
        page: 2,
        limit: 10,
        itemCount: 1,
        pageCount: 3,
        totalCount: 21,
        hasPreviousPage: true,
        hasNextPage: true,
      },
    });
  });

  it("throws a helpful error for invalid paginated responses", () => {
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);
    const invalidBody = { correlationId: "corr-321" } as unknown as {
      data: { id: string }[];
      meta?: never;
    };

    expect(() => unwrapPaginatedApiResponse(invalidBody, "/projects")).toThrow(
      "Invalid paginated API response for /projects (correlationId: corr-321)"
    );

    expect(consoleErrorSpy).toHaveBeenCalledWith(
      "[/projects] Unexpected paginated API response shape",
      { correlationId: "corr-321" }
    );
  });

  it("maps success rate values to the correct color class", () => {
    expect(getSuccessRateColor(80)).toBe("text-green-600");
    expect(getSuccessRateColor(50)).toBe("text-[#FCD116]");
    expect(getSuccessRateColor(20)).toBe("text-[#CE1126]");
  });

  it("formats budget values safely", () => {
    expect(formatBudget(1234.5)).toContain("1,234.50");
    expect(formatBudget("2000")).toContain("2,000.00");
    expect(formatBudget("PHP 3,000.00")).toBe("PHP 3,000.00");
    expect(formatBudget("not-a-number")).toBe("");
    expect(formatBudget(undefined)).toBe("");
  });

  it("formats valid dates and leaves invalid dates unchanged", () => {
    const formatted = formatDate("2026-04-13T00:00:00.000Z");

    expect(formatted).toContain("2026");
    expect(formatted).toContain("Apr");
    expect(formatDate("not-a-date")).toBe("not-a-date");
    expect(formatDate()).toBe("");
  });
});
