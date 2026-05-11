/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const testSpies = vi.hoisted(() => ({
  uploadDocumentsCard: vi.fn(),
  useUploadPageController: vi.fn(),
  useEvaluationProgressTimeline: vi.fn(),
  useUploadNavigationGuard: vi.fn(),
  shouldShowTour: vi.fn(),
  markPageTourDone: vi.fn(),
  setIsUploading: vi.fn(),
  setUploadProgress: vi.fn(),
  handleSubmit: vi.fn((event?: { preventDefault?: () => void }) => {
    event?.preventDefault?.();
  }),
}));

vi.mock("@/components/upload-project/upload-header", () => ({
  UploadPageHeader: () => <div data-testid="upload-page-header" />,
}));

vi.mock("@/components/upload-project/upload-page-tour", () => ({
  UploadPageTour: ({ onComplete }: { onComplete?: () => void }) => (
    <button type="button" onClick={() => onComplete?.()}>
      complete-upload-tour
    </button>
  ),
}));

vi.mock("./components/UploadDocumentsCard", () => ({
  UploadDocumentsCard: (props: unknown) => {
    testSpies.uploadDocumentsCard(props);
    return <div data-testid="upload-documents-card" />;
  },
}));

vi.mock("./hooks/useUploadPageController", () => ({
  useUploadPageController: () => testSpies.useUploadPageController(),
}));

vi.mock("./hooks/useEvaluationProgressTimeline", () => ({
  useEvaluationProgressTimeline: (props: unknown) =>
    testSpies.useEvaluationProgressTimeline(props),
}));

vi.mock("./hooks/useUploadNavigationGuard", () => ({
  useUploadNavigationGuard: (step: string, onBeforeLeave?: () => void) =>
    testSpies.useUploadNavigationGuard(step, onBeforeLeave),
}));

vi.mock("@/contexts/upload.context", () => ({
  useUpload: () => ({
    setIsUploading: testSpies.setIsUploading,
    setUploadProgress: testSpies.setUploadProgress,
    isUploading: false,
    uploadProgress: 0,
  }),
}));

vi.mock("@/hooks/useOnboardingTour", () => ({
  useOnboardingTour: () => ({
    shouldShowTour: testSpies.shouldShowTour,
    markPageTourDone: testSpies.markPageTourDone,
  }),
}));

import { UploadPage } from "./UploadPage";

function makeControllerState() {
  return {
    files: {
      proposal: undefined,
      tna: undefined,
    },
    error: "",
    isTimeoutError: false,
    uploadStepInfo: {
      step: "evaluating" as const,
      progress: 70,
      message: "Evaluating project...",
    },
    isProcessing: false,
    hasFileErrors: false,
    fileErrorMessage: "Please fix the selected files",
    setUploadStepInfo: vi.fn(),
    setUploadProgress: vi.fn(),
    handleFileUpload: vi.fn(),
    handleFileError: vi.fn(),
    handleSubmit: testSpies.handleSubmit,
  };
}

function renderPage() {
  return render(<UploadPage />);
}

describe("UploadPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    testSpies.shouldShowTour.mockReturnValue(false);
    testSpies.useUploadPageController.mockReturnValue(makeControllerState());
    testSpies.useUploadNavigationGuard.mockReturnValue({
      showGuardDialog: false,
      onConfirmLeave: vi.fn(),
      onCancelLeave: vi.fn(),
    });
  });

  it("passes controller data into the page and shows the upload tour when needed", () => {
    testSpies.shouldShowTour.mockReturnValue(true);
    const controller = makeControllerState();
    testSpies.useUploadPageController.mockReturnValue(controller);

    renderPage();

    expect(
      screen.getByRole("button", { name: "complete-upload-tour" })
    ).toBeInTheDocument();

    expect(testSpies.useEvaluationProgressTimeline).toHaveBeenCalledWith({
      uploadStep: "evaluating",
      setUploadStepInfo: controller.setUploadStepInfo,
      setUploadProgress: controller.setUploadProgress,
    });
    expect(testSpies.useUploadNavigationGuard).toHaveBeenCalledWith(
      "evaluating",
      expect.any(Function)
    );

    const cardProps = testSpies.uploadDocumentsCard.mock.calls[0]?.[0] as {
      files: unknown;
      error: string;
      onFileUpload: unknown;
      onFileError: unknown;
    };
    expect(cardProps.files).toBe(controller.files);
    expect(cardProps.error).toBe("Please fix the selected files");
    expect(cardProps.onFileUpload).toBe(controller.handleFileUpload);
    expect(cardProps.onFileError).toBe(controller.handleFileError);

    fireEvent.click(
      screen.getByRole("button", { name: "complete-upload-tour" })
    );
    expect(testSpies.markPageTourDone).toHaveBeenCalledWith("upload");
  });

  it("submits the form through handleSubmit and hides the tour when not needed", () => {
    const { container } = renderPage();
    const form = container.querySelector("form");

    expect(
      screen.queryByRole("button", { name: "complete-upload-tour" })
    ).not.toBeInTheDocument();
    expect(form).not.toBeNull();

    fireEvent.submit(form!);

    expect(testSpies.handleSubmit).toHaveBeenCalled();
  });
});
