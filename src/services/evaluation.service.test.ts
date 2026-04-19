import { beforeEach, describe, expect, it, vi } from "vitest";
import { api } from "@/lib/api/client";
import { API_ROUTES } from "@/lib/api/routes";
import {
  replaceRecommendationActionItems,
  submitEvaluationFeedback,
  updateProjectSummary,
  updateRecommendation,
  evaluateProject,
  uploadFiles,
} from "./evaluation.service";
import {
  EvaluationFeedbackResponse,
  ReplaceRecommendationActionItemsResponse,
  UpdateProjectSummaryResponse,
  UpdateRecommendationResponse,
  EvaluateResponse,
  UploadFilesResponse,
} from "@/types/evaluation";

vi.mock("@/lib/api/client", () => ({
  api: {
    patch: vi.fn(),
    post: vi.fn(),
    get: vi.fn(),
  },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

describe("file upload and evaluation services", () => {
  it("uploads TNA and project proposal files via POST /files/upload", async () => {
    const tna = new File(["tna"], "needs-analysis.pdf", {
      type: "application/pdf",
    });
    const projectProposal = new File(["proposal"], "project-proposal.pdf", {
      type: "application/pdf",
    });

    const mockResponse: UploadFilesResponse = {
      success: true,
      statusCode: 201,
      message: "Files uploaded successfully",
      timestamp: "2024-02-03T10:00:00.000Z",
      path: API_ROUTES.FILES.UPLOAD_FILES,
      correlationId: "550e8400-e29b-41d4-a716-446655440000",
      data: [
        {
          file_token: "tna-token",
          original_filename: "needs-analysis.pdf",
          file_size: tna.size,
          uploaded_at: "2024-02-03T10:00:00.000Z",
          document_type: "TNA",
        },
        {
          file_token: "proposal-token",
          original_filename: "project-proposal.pdf",
          file_size: projectProposal.size,
          uploaded_at: "2024-02-03T10:00:00.000Z",
          document_type: "PROJECT_PROPOSAL",
        },
      ],
    };

    vi.mocked(api.post).mockResolvedValueOnce({ data: mockResponse });

    const result = await uploadFiles(tna, projectProposal);

    expect(api.post).toHaveBeenCalledWith(
      API_ROUTES.FILES.UPLOAD_FILES,
      expect.any(FormData),
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    const formData = vi.mocked(api.post).mock.calls[0]?.[1] as FormData;
    expect(formData.get("tna")).toBe(tna);
    expect(formData.get("project_proposal")).toBe(projectProposal);
    expect(result).toEqual(mockResponse);
  });

  it("starts evaluation via POST /evaluate with the request payload", async () => {
    const payload = {
      evaluator_id: "550e8400-e29b-41d4-a716-446655440111",
      tna_file_token: "tna-token",
      proposal_file_token: "proposal-token",
    };

    const mockResponse: EvaluateResponse = {
      success: true,
      statusCode: 200,
      message: "Evaluation started successfully",
      timestamp: "2024-02-03T10:00:00.000Z",
      path: API_ROUTES.EVALUATION.EVALUATE,
      correlationId: "550e8400-e29b-41d4-a716-446655440000",
      data: {
        projectId: "550e8400-e29b-41d4-a716-446655440222",
        message: "Evaluation in progress",
      },
    };

    vi.mocked(api.post).mockResolvedValueOnce({ data: mockResponse });

    const result = await evaluateProject(payload);

    expect(api.post).toHaveBeenCalledWith(
      API_ROUTES.EVALUATION.EVALUATE,
      payload,
      { timeout: 300_000 }
    );
    expect(result).toEqual(mockResponse);
  });
});

describe("recommendation edit services", () => {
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

  it("submits evaluator feedback via POST /evaluation/:projectId/feedback", async () => {
    const projectId = "550e8400-e29b-41d4-a716-446655440000";
    const payload = {
      marketing_label: "High" as const,
      technological_label: "Medium" as const,
      financial_label: "High" as const,
      management_label: "High" as const,
      socio_economic_label: "Low" as const,
      environmental_label: "Medium" as const,
    };

    const mockResponse: EvaluationFeedbackResponse = {
      success: true,
      statusCode: 201,
      message: "Evaluation feedback submitted successfully",
      timestamp: "2024-02-03T10:00:00.000Z",
      path: `/api/v1/evaluation/${projectId}/feedback`,
      correlationId: "550e8400-e29b-41d4-a716-446655440999",
      data: {
        message: "Evaluation feedback submitted successfully",
        project_id: projectId,
        feedback_state: {
          submitted: true,
          submitted_at: "2024-02-03T10:00:00.000Z",
          can_submit: false,
        },
      },
    };

    vi.mocked(api.post).mockResolvedValueOnce({ data: mockResponse });

    const result = await submitEvaluationFeedback(projectId, payload);

    expect(api.post).toHaveBeenCalledWith(
      API_ROUTES.FEEDBACK.SUBMIT(projectId),
      payload
    );
    expect(result).toEqual(mockResponse);
  });
});
