import { beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import {
  replaceRecommendationActionItems,
  updateProjectSummary,
  updateRecommendation,
} from "./evaluation.service";
import {
  ReplaceRecommendationActionItemsResponse,
  UpdateProjectSummaryResponse,
  UpdateRecommendationResponse,
} from "@/types/evaluation";

vi.mock("@/lib/api/client", () => ({
  api: {
    patch: vi.fn(),
    post: vi.fn(),
    get: vi.fn(),
  },
}));

describe("recommendation edit services", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("updates recommendation fields via PATCH /recommendations/:id", async () => {
    const recommendationId = "550e8400-e29b-41d4-a716-446655440111";
    const payload = {
      title: "Strengthen financial controls",
      description:
        "Establish monthly cashflow tracking with variance analysis.",
      impact_level: "High Impact" as const,
    };

    const mockResponse: UpdateRecommendationResponse = {
      success: true,
      statusCode: 200,
      message: "Recommendation updated successfully",
      timestamp: "2024-02-03T10:00:00.000Z",
      path: `/api/v1/recommendations/${recommendationId}`,
      correlationId: "550e8400-e29b-41d4-a716-446655440000",
      data: {
        id: recommendationId,
        evaluation_id: "550e8400-e29b-41d4-a716-446655440222",
        category: "Financial",
        impact_level: "High Impact",
        title: payload.title,
        description: payload.description,
        display_order: 1,
        action_items: [],
      },
    };

    vi.mocked(api.patch).mockResolvedValueOnce({ data: mockResponse });

    const result = await updateRecommendation(recommendationId, payload);

    expect(api.patch).toHaveBeenCalledWith(
      API_ROUTES.RECOMMENDATION.UPDATE(recommendationId),
      payload
    );
    expect(result).toEqual(mockResponse);
  });

  it("replaces recommendation action items via PATCH /recommendations/:id/action-items", async () => {
    const recommendationId = "550e8400-e29b-41d4-a716-446655440111";
    const payload = {
      action_items: [
        { description: "Review monthly KPIs", display_order: 1 },
        { description: "Update operations SOP", display_order: 2 },
      ],
    };

    const mockResponse: ReplaceRecommendationActionItemsResponse = {
      success: true,
      statusCode: 200,
      message: "Recommendation action items updated successfully",
      timestamp: "2024-02-03T10:00:00.000Z",
      path: `/api/v1/recommendations/${recommendationId}/action-items`,
      correlationId: "550e8400-e29b-41d4-a716-446655440000",
      data: [
        {
          id: "550e8400-e29b-41d4-a716-446655440321",
          recommendation_id: recommendationId,
          description: "Review monthly KPIs",
          display_order: 1,
        },
        {
          id: "550e8400-e29b-41d4-a716-446655440322",
          recommendation_id: recommendationId,
          description: "Update operations SOP",
          display_order: 2,
        },
      ],
    };

    vi.mocked(api.patch).mockResolvedValueOnce({ data: mockResponse });

    const result = await replaceRecommendationActionItems(
      recommendationId,
      payload
    );

    expect(api.patch).toHaveBeenCalledWith(
      API_ROUTES.RECOMMENDATION.REPLACE_ACTION_ITEMS(recommendationId),
      payload
    );
    expect(result).toEqual(mockResponse);
  });

  it("updates project summary via PATCH /projects/:id/summary", async () => {
    const projectId = "550e8400-e29b-41d4-a716-446655440999";
    const payload = {
      project_title: "Updated Project Title",
      proponent_name: "Updated Proponent",
      sector: "Agriculture",
      budget: "750000",
    };

    const mockResponse: UpdateProjectSummaryResponse = {
      success: true,
      statusCode: 200,
      message: "Project summary updated successfully",
      timestamp: "2024-02-03T10:00:00.000Z",
      path: `/api/v1/projects/${projectId}/summary`,
      correlationId: "550e8400-e29b-41d4-a716-446655440000",
      data: {
        id: projectId,
        project_title: payload.project_title,
        proponent_name: payload.proponent_name,
        budget: payload.budget,
        sector: payload.sector,
        analysis_date: "2024-02-03",
      },
    };

    vi.mocked(api.patch).mockResolvedValueOnce({ data: mockResponse });

    const result = await updateProjectSummary(projectId, payload);

    expect(api.patch).toHaveBeenCalledWith(
      API_ROUTES.PROJECT.UPDATE_SUMMARY(projectId),
      payload
    );
    expect(result).toEqual(mockResponse);
  });
});
