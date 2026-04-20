import { beforeEach, describe, expect, it, vi } from "vitest";
import { useMutation } from "@tanstack/react-query";
import { replaceRecommendationActionItems } from "@/services/evaluation.service";
import { useReplaceRecommendationActionItems } from "./useReplaceRecommendationActionItems";
import type { AxiosError } from "axios";
import type { ApiResponse } from "@/types/api";

vi.mock("@tanstack/react-query", () => ({
  useMutation: vi.fn((options) => options),
}));

vi.mock("@/services/evaluation.service", () => ({
  replaceRecommendationActionItems: vi.fn(),
}));

describe("useReplaceRecommendationActionItems", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls replaceRecommendationActionItems with the recommendation id and payload", async () => {
    const variables = {
      recommendationId: "reco-123",
      payload: {
        action_items: [
          { description: "Review monthly KPIs", display_order: 1 },
          { description: "Update operations SOP", display_order: 2 },
        ],
      },
    };
    const response = {
      success: true,
      statusCode: 200,
      message: "Recommendation action items updated successfully",
      timestamp: "2026-04-12T00:00:00.000Z",
      path: `/api/v1/recommendations/${variables.recommendationId}/action-items`,
      correlationId: "corr-id",
      data: [
        {
          id: "action-1",
          recommendation_id: variables.recommendationId,
          description: "Review monthly KPIs",
          display_order: 1,
        },
        {
          id: "action-2",
          recommendation_id: variables.recommendationId,
          description: "Update operations SOP",
          display_order: 2,
        },
      ],
    };

    vi.mocked(replaceRecommendationActionItems).mockResolvedValueOnce(response);

    useReplaceRecommendationActionItems();

    const mutationOptions = vi.mocked(useMutation).mock.calls[0]?.[0];

    expect(mutationOptions).toBeDefined();
    expect(mutationOptions?.mutationFn).toBeTypeOf("function");

    const mutationFn = mutationOptions?.mutationFn;

    if (typeof mutationFn !== "function") {
      throw new Error("Expected mutationFn to be a function");
    }

    const result = await mutationFn(variables, {} as never);

    expect(replaceRecommendationActionItems).toHaveBeenCalledWith(
      variables.recommendationId,
      variables.payload
    );
    expect(result).toEqual(response);
  });

  it("propagates errors when replacing recommendation action items fails", async () => {
    const variables = {
      recommendationId: "reco-123",
      payload: {
        action_items: [
          { description: "Review monthly KPIs", display_order: 1 },
          { description: "Update operations SOP", display_order: 2 },
        ],
      },
    };
    const error = new Error("Unable to replace recommendation action items");

    vi.mocked(replaceRecommendationActionItems).mockRejectedValueOnce(error);

    useReplaceRecommendationActionItems();

    const mutationOptions = vi.mocked(useMutation).mock.calls[0]?.[0];
    const mutationFn = mutationOptions?.mutationFn;

    if (typeof mutationFn !== "function") {
      throw new Error("Expected mutationFn to be a function");
    }

    await expect(mutationFn(variables, {} as never)).rejects.toThrow(
      "Unable to replace recommendation action items"
    );
    expect(replaceRecommendationActionItems).toHaveBeenCalledWith(
      variables.recommendationId,
      variables.payload
    );
  });

  it("propagates axios errors with API response details", async () => {
    const variables = {
      recommendationId: "reco-123",
      payload: {
        action_items: [
          { description: "Review monthly KPIs", display_order: 1 },
        ],
      },
    };
    const error = {
      message: "Request failed with status code 500",
      response: {
        status: 500,
        data: {
          success: false,
          statusCode: 500,
          message: "Failed to replace recommendation action items",
          timestamp: "2026-04-12T00:00:00.000Z",
          path: `/api/v1/recommendations/${variables.recommendationId}/action-items`,
          correlationId: "corr-id",
          data: null,
        },
      },
    } as AxiosError<ApiResponse<null>>;

    vi.mocked(replaceRecommendationActionItems).mockRejectedValueOnce(error);

    useReplaceRecommendationActionItems();

    const mutationOptions = vi.mocked(useMutation).mock.calls[0]?.[0];
    const mutationFn = mutationOptions?.mutationFn;

    if (typeof mutationFn !== "function") {
      throw new Error("Expected mutationFn to be a function");
    }

    await expect(mutationFn(variables, {} as never)).rejects.toBe(error);
    expect(replaceRecommendationActionItems).toHaveBeenCalledWith(
      variables.recommendationId,
      variables.payload
    );
  });
});
