/** @vitest-environment jsdom */
import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { evaluateProject } from "@/services/evaluation.service";
import { useEvaluateProject } from "./useEvaluateProject";

vi.mock("@/services/evaluation.service", () => ({
  evaluateProject: vi.fn(),
}));

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      mutations: { retry: false },
      queries: { retry: false },
    },
  });

  return function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
}

describe("useEvaluateProject", () => {
  it("calls evaluateProject with the evaluation request", async () => {
    const request = {
      evaluator_id: "550e8400-e29b-41d4-a716-446655440111",
      tna_file_token: "tna-token",
      proposal_file_token: "proposal-token",
    };
    const response = {
      success: true,
      statusCode: 200,
      message: "Evaluation started successfully",
      timestamp: "2024-02-03T10:00:00.000Z",
      path: "/evaluate",
      correlationId: "550e8400-e29b-41d4-a716-446655440000",
      data: {
        projectId: "550e8400-e29b-41d4-a716-446655440222",
        message: "Evaluation in progress",
      },
    };

    vi.mocked(evaluateProject).mockResolvedValueOnce(response);

    const { result } = renderHook(() => useEvaluateProject(), {
      wrapper: createWrapper(),
    });

    let data;
    await act(async () => {
      data = await result.current.mutateAsync(request);
    });

    expect(evaluateProject).toHaveBeenCalledWith(request);
    expect(data).toEqual(response);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});
