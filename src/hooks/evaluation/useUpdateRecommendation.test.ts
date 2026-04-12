import { beforeEach, describe, expect, it, vi } from "vitest";
import { useMutation } from "@tanstack/react-query";
import { updateRecommendation } from "@/services/evaluation.service";
import { useUpdateRecommendation } from "./useUpdateRecommendation";

vi.mock("@tanstack/react-query", () => ({
  useMutation: vi.fn((options) => options),
}));

vi.mock("@/services/evaluation.service", () => ({
  updateRecommendation: vi.fn(),
}));

describe("useUpdateRecommendation", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls updateRecommendation with the recommendation id and payload", async () => {
    const variables = {
      recommendationId: "reco-123",
      payload: {
        title: "Improve budgeting process",
        description: "Add monthly budget reviews and variance checks.",
        impact_level: "High Impact" as const,
      },
    };
    const response = {
      success: true,
      statusCode: 200,
      message: "Recommendation updated successfully",
      timestamp: "2026-04-12T00:00:00.000Z",
      path: `/api/v1/recommendations/${variables.recommendationId}`,
      correlationId: "corr-id",
      data: {
        id: variables.recommendationId,
        evaluation_id: "eval-123",
        category: "Financial",
        impact_level: variables.payload.impact_level,
        title: variables.payload.title,
        description: variables.payload.description,
        display_order: 1,
        action_items: [],
      },
    };

    vi.mocked(updateRecommendation).mockResolvedValueOnce(response);

    useUpdateRecommendation();

    const mutationOptions = vi.mocked(useMutation).mock.calls[0]?.[0];

    expect(mutationOptions).toBeDefined();
    expect(mutationOptions?.mutationFn).toBeTypeOf("function");

    const mutationFn = mutationOptions?.mutationFn;

    if (typeof mutationFn !== "function") {
      throw new Error("Expected mutationFn to be a function");
    }

    const result = await mutationFn(variables, {} as never);

    expect(updateRecommendation).toHaveBeenCalledWith(
      variables.recommendationId,
      variables.payload
    );
    expect(result).toEqual(response);
  });

  it("propagates errors when updateRecommendation fails", async () => {
    const variables = {
      recommendationId: "reco-123",
      payload: {
        title: "Improve budgeting process",
        description: "Add monthly budget reviews and variance checks.",
        impact_level: "High Impact" as const,
      },
    };
    const error = new Error("Unable to update recommendation");

    vi.mocked(updateRecommendation).mockRejectedValueOnce(error);

    useUpdateRecommendation();

    const mutationOptions = vi.mocked(useMutation).mock.calls[0]?.[0];
    const mutationFn = mutationOptions?.mutationFn;

    if (typeof mutationFn !== "function") {
      throw new Error("Expected mutationFn to be a function");
    }

    await expect(mutationFn(variables, {} as never)).rejects.toThrow(
      "Unable to update recommendation"
    );
    expect(updateRecommendation).toHaveBeenCalledWith(
      variables.recommendationId,
      variables.payload
    );
  });
});
