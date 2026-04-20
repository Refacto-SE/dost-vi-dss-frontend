import { beforeEach, describe, expect, it, vi } from "vitest";
import { useQuery } from "@tanstack/react-query";
import { fetchEvaluationDetails } from "@/services/evaluation.service";
import { useEvaluationDetails } from "./useEvaluationDetails";

vi.mock("@tanstack/react-query", () => ({
  useQuery: vi.fn((options) => options),
}));

vi.mock("@/services/evaluation.service", () => ({
  fetchEvaluationDetails: vi.fn(),
}));

describe("useEvaluationDetails", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("sets the expected query options for a valid project id", async () => {
    const projectId = "project-123";

    useEvaluationDetails(projectId);

    const queryOptions = vi.mocked(useQuery).mock.calls[0]?.[0];

    expect(queryOptions).toBeDefined();
    expect(queryOptions?.queryKey).toEqual(["evaluation", projectId]);
    expect(queryOptions?.enabled).toBe(true);
    expect(queryOptions?.staleTime).toBe(2 * 60 * 1000);
    expect(queryOptions?.gcTime).toBe(10 * 60 * 1000);
    expect(queryOptions?.refetchOnWindowFocus).toBe(false);

    const queryFn = queryOptions?.queryFn;

    expect(queryFn).toBeTypeOf("function");

    if (typeof queryFn !== "function") {
      throw new Error("Expected queryFn to be a function");
    }

    await queryFn({} as never);

    expect(fetchEvaluationDetails).toHaveBeenCalledWith(projectId);
  });

  it("disables the query when project id is null", () => {
    useEvaluationDetails(null);

    const queryOptions = vi.mocked(useQuery).mock.calls[0]?.[0];

    expect(queryOptions?.queryKey).toEqual(["evaluation", null]);
    expect(queryOptions?.enabled).toBe(false);
  });

  it("disables the query when enabled is false", () => {
    useEvaluationDetails("project-123", false);

    const queryOptions = vi.mocked(useQuery).mock.calls[0]?.[0];

    expect(queryOptions?.enabled).toBe(false);
  });
});
