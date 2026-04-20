import { beforeEach, describe, expect, it, vi } from "vitest";
import type { EvaluationDetailsResponse } from "@/types/evaluation";
import { useUpdateProjectSummary } from "./useUpdateProjectSummary";
import type { AxiosError } from "axios";
import type { ApiResponse } from "@/types/api";

interface MutationOptionsLike {
  onMutate?: (variables: {
    projectId: string;
    payload: Record<string, unknown>;
  }) => Promise<
    { previousEvaluation: EvaluationDetailsResponse | undefined } | undefined
  >;
  onError?: (
    error: AxiosError<ApiResponse<null>>,
    variables: { projectId: string; payload: Record<string, unknown> },
    context: { previousEvaluation: EvaluationDetailsResponse | undefined }
  ) => void;
  onSettled?: (
    data: unknown,
    error: unknown,
    variables: { projectId: string; payload: Record<string, unknown> },
    context: unknown
  ) => void;
}

const mockCancelQueries = vi.fn();
const mockGetQueryData = vi.fn();
const mockSetQueryData = vi.fn();
const mockInvalidateQueries = vi.fn();
const mockUseMutation = vi.fn((options) => options);
const mockUpdateProjectSummary = vi.fn();

vi.mock("@/services/evaluation.service", () => ({
  updateProjectSummary: (...args: unknown[]) =>
    mockUpdateProjectSummary(...args),
}));

vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({
    cancelQueries: mockCancelQueries,
    getQueryData: mockGetQueryData,
    setQueryData: mockSetQueryData,
    invalidateQueries: mockInvalidateQueries,
  }),
  useMutation: (options: unknown) => mockUseMutation(options),
}));

describe("useUpdateProjectSummary", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("applies optimistic cache update in onMutate", async () => {
    const previousEvaluation: EvaluationDetailsResponse = {
      success: true,
      statusCode: 200,
      message: "ok",
      timestamp: "2026-02-22T00:00:00.000Z",
      path: "/api/v1/evaluation/proj-1",
      correlationId: "corr-id",
      data: {
        project_id: "proj-1",
        feedback_state: {
          submitted: false,
          submitted_at: null,
          can_submit: true,
        },
        project_title: "Old title",
        budget: 500,
        sector: "Old sector",
        evaluated_at: "2026-02-22T00:00:00.000Z",
        evaluator: { id: "e1", name: "Eval", email: "eval@example.com" },
        proponent: {
          id: "p1",
          name: "Old proponent",
          email: "p@example.com",
          contact_number: "09123456789",
        },
        meta_evaluation: {
          overall_success_rate: 80,
          overall_confidence: 88,
          status_label: "Analyzed",
        },
        analysis_summary: {
          strengths: "s",
          areas_for_attention: "a",
          market_assessment: "m",
        },
        ai_summary: {
          content: "summary",
          generated_at: "2026-02-22T00:00:00.000Z",
        },
        section_results: [],
      },
    };

    mockGetQueryData.mockReturnValue(previousEvaluation);

    useUpdateProjectSummary();

    const mutationOptions = mockUseMutation.mock.calls[0]?.[0] as
      | MutationOptionsLike
      | undefined;

    expect(mutationOptions?.onMutate).toBeDefined();

    const context = await mutationOptions?.onMutate?.({
      projectId: "proj-1",
      payload: {
        project_title: "New title",
        proponent_name: "New proponent",
        sector: "New sector",
        budget: "750000",
      },
    });

    expect(mockCancelQueries).toHaveBeenCalledWith({
      queryKey: ["evaluation", "proj-1"],
    });
    expect(mockSetQueryData).toHaveBeenCalledWith(
      ["evaluation", "proj-1"],
      expect.objectContaining({
        data: expect.objectContaining({
          project_title: "New title",
          budget: 750000,
          sector: "New sector",
          proponent: expect.objectContaining({
            name: "New proponent",
          }),
        }),
      })
    );
    expect(context?.previousEvaluation).toEqual(previousEvaluation);
  });

  it("rolls back cache on error and invalidates queries on settled", async () => {
    const previousEvaluation = { success: true } as EvaluationDetailsResponse;

    useUpdateProjectSummary();

    const mutationOptions = mockUseMutation.mock.calls[0]?.[0] as
      | MutationOptionsLike
      | undefined;

    expect(mutationOptions?.onError).toBeDefined();
    expect(mutationOptions?.onSettled).toBeDefined();

    mutationOptions?.onError?.(
      new Error("failed") as AxiosError<ApiResponse<null>>,
      { projectId: "proj-2", payload: {} },
      {
        previousEvaluation,
      }
    );

    expect(mockSetQueryData).toHaveBeenCalledWith(
      ["evaluation", "proj-2"],
      previousEvaluation
    );

    mutationOptions?.onSettled?.(
      undefined,
      undefined,
      { projectId: "proj-2", payload: {} },
      undefined
    );

    expect(mockInvalidateQueries).toHaveBeenCalledWith({
      queryKey: ["evaluation", "proj-2"],
    });
    expect(mockInvalidateQueries).toHaveBeenCalledWith({
      queryKey: ["projects"],
    });
  });
});
