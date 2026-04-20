/** @vitest-environment jsdom */
import type React from "react";
import { AxiosError } from "axios";
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  routerPush: vi.fn(),
  setIsUploading: vi.fn(),
  setUploadProgress: vi.fn(),
  setSelectedProjectId: vi.fn(),
  removeQueries: vi.fn(),
  invalidateQueries: vi.fn(),
  toastSuccess: vi.fn(),
  toastError: vi.fn(),
  uploadFiles: vi.fn(),
  evaluateProject: vi.fn(),
  useAuth: vi.fn((): { user: { id: string } | null } => ({
    user: { id: "user-1" },
  })),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.routerPush }),
}));

vi.mock("@tanstack/react-query", () => ({
  useQueryClient: () => ({
    removeQueries: mocks.removeQueries,
    invalidateQueries: mocks.invalidateQueries,
  }),
}));

vi.mock("sonner", () => ({
  toast: {
    success: mocks.toastSuccess,
    error: mocks.toastError,
  },
}));

vi.mock("@/contexts/auth.context", () => ({
  useAuth: () => mocks.useAuth(),
}));

vi.mock("@/contexts/upload.context", () => ({
  useUpload: () => ({
    setIsUploading: mocks.setIsUploading,
    setUploadProgress: mocks.setUploadProgress,
  }),
}));

vi.mock("@/stores", () => ({
  useProjectSelection: () => ({
    setSelectedProjectId: mocks.setSelectedProjectId,
  }),
}));

vi.mock("@/hooks/evaluation", () => ({
  useUploadFiles: () => ({ mutateAsync: mocks.uploadFiles }),
  useEvaluateProject: () => ({ mutateAsync: mocks.evaluateProject }),
}));

import { useUploadPageController } from "./useUploadPageController";

type ControllerResult = {
  current: ReturnType<typeof useUploadPageController>;
};

function renderController() {
  return renderHook(() => useUploadPageController());
}

function makePdf(name: string, text = name) {
  return new File([text], name, { type: "application/pdf" });
}

function uploadRequiredFiles(result: ControllerResult) {
  const proposal = makePdf("proposal.pdf", "proposal");
  const tna = makePdf("tna.pdf", "tna");

  act(() => {
    result.current.handleFileUpload("proposal", proposal);
    result.current.handleFileUpload("tna", tna);
  });

  return { proposal, tna };
}

async function submitForm(result: ControllerResult) {
  await act(async () => {
    await result.current.handleSubmit({
      preventDefault: vi.fn(),
    } as unknown as React.FormEvent);
  });
}

describe("useUploadPageController", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.useAuth.mockReturnValue({ user: { id: "user-1" } });
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows an error when the user submits without both files", async () => {
    const { result } = renderController();

    await submitForm(result);

    expect(result.current.error).toBe("Please upload both required documents");
    expect(mocks.uploadFiles).not.toHaveBeenCalled();
  });

  it("shows an error when no user is logged in", async () => {
    mocks.useAuth.mockReturnValue({ user: null });
    const { result } = renderController();

    uploadRequiredFiles(result);
    await submitForm(result);

    expect(result.current.error).toBe(
      "User authentication required. Please log in again."
    );
    expect(mocks.uploadFiles).not.toHaveBeenCalled();
  });

  it("removes a file when validation says that file is invalid", () => {
    const { result } = renderController();
    const proposal = makePdf("proposal.pdf", "proposal");

    act(() => {
      result.current.handleFileUpload("proposal", proposal);
    });

    expect(result.current.files.proposal).toBe(proposal);

    act(() => {
      result.current.handleFileError("proposal", true, "Too large");
    });

    expect(result.current.files.proposal).toBeUndefined();
    expect(result.current.hasFileErrors).toBe(true);
    expect(result.current.fileErrorMessage).toBe("Too large");
  });

  it("shows the parsed timeout error when upload fails", async () => {
    const timeoutError = new AxiosError("timeout", "ECONNABORTED");

    mocks.uploadFiles.mockRejectedValue(timeoutError);

    const { result } = renderController();

    uploadRequiredFiles(result);
    await submitForm(result);

    expect(result.current.isTimeoutError).toBe(true);
    expect(result.current.uploadStepInfo.step).toBe("error");
    expect(result.current.error).toContain("could not finish analyzing");
    expect(mocks.toastError).toHaveBeenCalled();
  });

  it("uploads files, starts evaluation, then redirects on success", async () => {
    vi.useFakeTimers();

    mocks.uploadFiles.mockResolvedValue({
      success: true,
      data: [
        { document_type: "TNA", file_token: "tna-token" },
        { document_type: "PROJECT_PROPOSAL", file_token: "prop-token" },
      ],
    });
    mocks.evaluateProject.mockResolvedValue({
      success: true,
      data: { projectId: "proj-99" },
    });

    const { result } = renderController();
    const { proposal, tna } = uploadRequiredFiles(result);

    const submitPromise = submitForm(result);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });

    await submitPromise;

    expect(mocks.uploadFiles).toHaveBeenCalledWith({
      tna,
      projectProposal: proposal,
    });
    expect(mocks.evaluateProject).toHaveBeenCalledWith({
      evaluator_id: "user-1",
      tna_file_token: "tna-token",
      proposal_file_token: "prop-token",
    });
    expect(mocks.setSelectedProjectId).toHaveBeenCalledWith("proj-99");
    expect(mocks.removeQueries).toHaveBeenCalledWith({
      queryKey: ["evaluation", "proj-99"],
      exact: true,
    });
    expect(mocks.invalidateQueries).toHaveBeenCalled();
    expect(mocks.routerPush).toHaveBeenCalledWith("/prediction");
    expect(mocks.toastSuccess).toHaveBeenCalled();
  });
});
