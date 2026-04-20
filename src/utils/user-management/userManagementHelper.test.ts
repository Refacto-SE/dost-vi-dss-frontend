import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  generatePaginationItems,
  toTitleCase,
  toUiUser,
  unwrapApiResponse,
  unwrapSingleApiResponse,
  validateEmail,
} from "./userManagementHelper";

describe("userManagementHelper", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("unwraps array responses in both plain and wrapped formats", () => {
    expect(unwrapApiResponse([{ id: 1 }], "/users")).toEqual([{ id: 1 }]);
    expect(unwrapApiResponse({ data: [{ id: 2 }] }, "/users")).toEqual([
      { id: 2 },
    ]);
  });

  it("throws a helpful error for invalid array response shapes", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() =>
      unwrapApiResponse({ correlationId: "abc-123" } as never, "/users")
    ).toThrow("Invalid API response for /users (correlationId: abc-123)");
    expect(consoleSpy).toHaveBeenCalled();
  });

  it("unwraps single-item responses", () => {
    expect(unwrapSingleApiResponse({ data: { id: 1 } })).toEqual({ id: 1 });
    expect(unwrapSingleApiResponse({ id: 2 })).toEqual({ id: 2 });
  });

  it("maps API users into UI users", () => {
    expect(
      toUiUser({
        id: 10,
        name: "  Ada Lovelace  ",
        email: "ada@example.com",
        role: "ADMIN",
        status: "PENDING_VERIFICATION",
        evaluation_count: 5,
        created_at: "2026-01-01 10:00:00",
        office: "Main Office",
        position: "Director",
      })
    ).toEqual({
      id: "10",
      name: "Ada Lovelace",
      email: "ada@example.com",
      role: "admin",
      status: "pending-verification",
      evaluations: 5,
      created_at: "2026-01-01 10:00:00",
      office: "Main Office",
      position: "Director",
    });
  });

  it("falls back to derived name, evaluator role, and default status values", () => {
    expect(
      toUiUser({
        id: "20",
        firstName: "grace",
        lastName: "hopper",
        email: "grace@example.com",
        role: "EVALUATOR",
        status: "UNKNOWN",
        evaluationsCount: 2,
        department: "Research",
      })
    ).toEqual({
      id: "20",
      name: "grace hopper",
      email: "grace@example.com",
      role: "evaluator",
      status: "deactivated",
      evaluations: 2,
      created_at: undefined,
      office: "Research",
      position: "",
    });
  });

  it("builds pagination items for small and large page counts", () => {
    expect(generatePaginationItems(3, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(generatePaginationItems(5, 10)).toEqual([
      1,
      "ellipsis",
      4,
      5,
      6,
      "ellipsis",
      10,
    ]);
  });

  it("converts text to title case", () => {
    expect(toTitleCase("jOhN doE")).toBe("John Doe");
  });

  it("validates required and invalid emails", () => {
    expect(validateEmail("")).toEqual({
      isValid: false,
      errorMessage: "Email is required",
    });
    expect(validateEmail("bad-email")).toEqual({
      isValid: false,
      errorMessage: "Please enter a valid email address",
    });
    expect(validateEmail("ada@example.com")).toEqual({ isValid: true });
  });
});
