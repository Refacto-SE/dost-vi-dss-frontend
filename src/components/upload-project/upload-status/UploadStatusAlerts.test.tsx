/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  ESTIMATED_EVALUATION_DURATION,
  LONG_WAIT_MESSAGE,
} from "./progress-config";
import { UploadStatusAlerts } from "./UploadStatusAlerts";

function renderAlerts(
  props: Partial<React.ComponentProps<typeof UploadStatusAlerts>> = {}
) {
  return render(
    <UploadStatusAlerts
      uploadStepInfo={{
        step: "idle",
        progress: 0,
        message: "",
      }}
      error=""
      isProcessing={false}
      {...props}
    />
  );
}

describe("UploadStatusAlerts", () => {
  it("shows upload progress details and uploaded file names while uploading", () => {
    renderAlerts({
      isProcessing: true,
      uploadStepInfo: {
        step: "uploading",
        progress: 45,
        message: "Uploading files...",
      },
      fileNames: {
        proposal: "proposal.pdf",
        tna: "tna.pdf",
      },
    });

    expect(screen.getByText("Uploading files...")).toBeInTheDocument();
    expect(screen.getByText("45% Complete")).toBeInTheDocument();
    expect(screen.getByText("Uploading your files...")).toBeInTheDocument();
    expect(screen.getByText(/proposal\.pdf/)).toBeInTheDocument();
    expect(screen.getByText(/tna\.pdf/)).toBeInTheDocument();
  });

  it("shows the long-wait evaluation message and duration hint", () => {
    renderAlerts({
      isProcessing: true,
      uploadStepInfo: {
        step: "evaluating",
        progress: 98,
        message: LONG_WAIT_MESSAGE,
      },
    });

    expect(screen.getByText("AI Analysis in Progress")).toBeInTheDocument();
    expect(
      screen.getByText(
        "Processing is taking a bit longer than usual, but your evaluation is still running safely in the background."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        `Typical processing time: ${ESTIMATED_EVALUATION_DURATION}`
      )
    ).toBeInTheDocument();
  });

  it("shows timeout guidance and the supported formats info when idle with an error", () => {
    renderAlerts({
      error: "The upload timed out.",
      isTimeoutError: true,
      uploadStepInfo: {
        step: "idle",
        progress: 0,
        message: "",
      },
    });

    expect(screen.getByText("The upload timed out.")).toBeInTheDocument();
    expect(
      screen.getByText(
        "This usually happens when a file is hard to parse. Try re-exporting the document (PDF/DOCX), then upload again."
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Supported formats: PDF, DOCX • Max size: 100MB per file"
      )
    ).toBeInTheDocument();
  });
});
