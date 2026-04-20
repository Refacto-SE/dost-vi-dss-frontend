/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { UploadStepInfo } from "@/components/upload-project/upload-status";

const testSpies = vi.hoisted(() => ({
  uploadStatusAlerts: vi.fn(),
  uploadSubmitButton: vi.fn(),
}));

vi.mock(
  "@/components/upload-project/file-upload-field/FileUploadField",
  () => ({
    FileUploadField: ({
      id,
      label,
      onFileChange,
      onError,
    }: {
      id: string;
      label: string;
      onFileChange: (file: File) => void;
      onError?: (hasError: boolean, message: string) => void;
    }) => (
      <div data-testid={id}>
        <span>{label}</span>
        <button
          type="button"
          onClick={() =>
            onFileChange(
              new File([id], `${id}.pdf`, { type: "application/pdf" })
            )
          }
        >
          select-{id}
        </button>
        <button type="button" onClick={() => onError?.(true, `${id} invalid`)}>
          error-{id}
        </button>
      </div>
    ),
  })
);

vi.mock("@/components/upload-project/upload-status", () => ({
  UploadStatusAlerts: (props: unknown) => {
    testSpies.uploadStatusAlerts(props);
    return <div data-testid="upload-status-alerts" />;
  },
}));

vi.mock("@/components/upload-project/upload-submit-button", () => ({
  UploadSubmitButton: (props: unknown) => {
    testSpies.uploadSubmitButton(props);
    return <button type="submit">Submit for AI Analysis</button>;
  },
}));

import { UploadDocumentsCard } from "./UploadDocumentsCard";

function makeStepInfo(
  step: UploadStepInfo["step"],
  progress = 0,
  message = ""
): UploadStepInfo {
  return { step, progress, message };
}

function makePdf(name: string) {
  return new File([name], name, { type: "application/pdf" });
}

function renderCard(
  props: Partial<React.ComponentProps<typeof UploadDocumentsCard>> = {}
) {
  const onFileUpload = vi.fn();
  const onFileError = vi.fn();

  render(
    <UploadDocumentsCard
      files={{}}
      uploadStepInfo={makeStepInfo("idle")}
      isProcessing={false}
      hasFileErrors={false}
      error=""
      onFileUpload={onFileUpload}
      onFileError={onFileError}
      {...props}
    />
  );

  return { onFileUpload, onFileError };
}

describe("UploadDocumentsCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows the upload fields and passes file events back to the parent", () => {
    const { onFileUpload, onFileError } = renderCard();

    fireEvent.click(
      screen.getByRole("button", { name: "select-proposal-upload" })
    );
    fireEvent.click(screen.getByRole("button", { name: "error-tna-upload" }));

    expect(onFileUpload).toHaveBeenCalledWith("proposal", expect.any(File));
    expect(onFileError).toHaveBeenCalledWith("tna", true, "tna-upload invalid");
    expect(
      screen.getByRole("button", { name: /submit for ai analysis/i })
    ).toBeInTheDocument();
  });

  it("shows uploaded files and hides the upload form while evaluating", () => {
    const files = {
      proposal: makePdf("proposal.pdf"),
      tna: makePdf("tna.pdf"),
    };

    renderCard({
      files,
      uploadStepInfo: makeStepInfo("evaluating", 70, "Evaluating project..."),
      isProcessing: true,
    });

    expect(screen.getByText("Uploaded Files")).toBeInTheDocument();
    expect(screen.getByText("proposal.pdf")).toBeInTheDocument();
    expect(screen.getByText("tna.pdf")).toBeInTheDocument();
    expect(screen.queryByTestId("proposal-upload")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /submit for ai analysis/i })
    ).not.toBeInTheDocument();

    const alertProps = testSpies.uploadStatusAlerts.mock.calls[0]?.[0] as {
      fileNames: { proposal?: string; tna?: string };
    };
    expect(alertProps.fileNames).toEqual({
      proposal: "proposal.pdf",
      tna: "tna.pdf",
    });
  });
});
