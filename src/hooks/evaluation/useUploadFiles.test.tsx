/** @vitest-environment jsdom */
import { act, renderHook, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { describe, expect, it, vi } from "vitest";
import { uploadFiles } from "@/services/evaluation.service";
import { useUploadFiles } from "./useUploadFiles";

vi.mock("@/services/evaluation.service", () => ({
  uploadFiles: vi.fn(),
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

describe("useUploadFiles", () => {
  it("calls uploadFiles with the selected files", async () => {
    const tna = new File(["tna"], "tna.pdf", { type: "application/pdf" });
    const projectProposal = new File(["proposal"], "proposal.pdf", {
      type: "application/pdf",
    });
    const response = {
      success: true,
      statusCode: 201,
      message: "Files uploaded successfully",
      timestamp: "2024-02-03T10:00:00.000Z",
      path: "/files/upload",
      correlationId: "550e8400-e29b-41d4-a716-446655440000",
      data: [],
    };

    vi.mocked(uploadFiles).mockResolvedValueOnce(response);

    const { result } = renderHook(() => useUploadFiles(), {
      wrapper: createWrapper(),
    });

    let data;
    await act(async () => {
      data = await result.current.mutateAsync({ tna, projectProposal });
    });

    expect(uploadFiles).toHaveBeenCalledWith(tna, projectProposal);
    expect(data).toEqual(response);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
  });
});
