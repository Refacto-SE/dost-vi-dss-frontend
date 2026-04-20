/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ProjectProposal } from "@/types/prediction";

const testSpies = vi.hoisted(() => ({
  useIndividualProjectExport: vi.fn(),
  exportProjectPdf: vi.fn(),
}));

vi.mock("@/hooks/export", () => ({
  useIndividualProjectExport: () => testSpies.useIndividualProjectExport(),
}));

import { RecommendationActions } from "./RecommendationActions";

function makeProject(
  overrides: Partial<ProjectProposal> = {}
): ProjectProposal {
  return {
    id: "project-123",
    title: "Livelihood Support Program",
    proponent: "Sample Proponent",
    sector: "Agriculture",
    budget: "1000000",
    submissionDate: "2026-04-12",
    status: "Likely Successful",
    successRate: 89,
    confidence: 92,
    ...overrides,
  };
}

describe("RecommendationActions", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    testSpies.useIndividualProjectExport.mockReturnValue({
      exportProjectPdf: testSpies.exportProjectPdf,
      isExporting: false,
    });
  });

  it("navigates back to predictions and exports the selected project", () => {
    const onNavigateToPrediction = vi.fn();

    render(
      <RecommendationActions
        onNavigateToPrediction={onNavigateToPrediction}
        selectedProject={makeProject()}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /back to predictions/i })
    );
    fireEvent.click(
      screen.getByRole("button", { name: /export full result/i })
    );

    expect(onNavigateToPrediction).toHaveBeenCalledTimes(1);
    expect(testSpies.exportProjectPdf).toHaveBeenCalledWith("project-123");
    expect(
      screen.getByRole("button", { name: /export full result/i })
    ).toHaveAttribute("title", "Export full result as PDF");
  });

  it("shows the exporting state while the PDF is being prepared", () => {
    testSpies.useIndividualProjectExport.mockReturnValue({
      exportProjectPdf: testSpies.exportProjectPdf,
      isExporting: true,
    });

    render(
      <RecommendationActions
        onNavigateToPrediction={vi.fn()}
        selectedProject={makeProject()}
      />
    );

    const exportButton = screen.getByRole("button", {
      name: /preparing pdf/i,
    });

    expect(exportButton).toBeDisabled();
    expect(exportButton).toHaveAttribute("title", "Export in progress...");
  });

  it("does not trigger export while the export is already in progress", () => {
    testSpies.useIndividualProjectExport.mockReturnValue({
      exportProjectPdf: testSpies.exportProjectPdf,
      isExporting: true,
    });

    render(
      <RecommendationActions
        onNavigateToPrediction={vi.fn()}
        selectedProject={makeProject()}
      />
    );

    const exportButton = screen.getByRole("button", {
      name: /preparing pdf/i,
    });

    fireEvent.click(exportButton);

    expect(testSpies.exportProjectPdf).not.toHaveBeenCalled();
  });
});
