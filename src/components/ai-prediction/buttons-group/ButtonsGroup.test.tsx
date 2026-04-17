/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen, fireEvent } from "@testing-library/react";
import { ButtonsGroup } from "./ButtonsGroup";
import { ProjectProposal } from "@/types/prediction";
import { vi } from "vitest";

const pushMock = vi.fn();
const exportProjectPdfMock = vi.fn();

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: pushMock }),
}));

vi.mock("@/stores", () => ({
  useProjectSelection: () => ({ selectedProjectId: "123" }),
}));

vi.mock("@/hooks/export", () => ({
  useIndividualProjectExport: () => ({
    exportProjectPdf: exportProjectPdfMock,
    isExporting: false,
  }),
}));

describe("ButtonsGroup", () => {
  const selectedProject: ProjectProposal = {
    id: "123",
    title: "AI Research Proposal",
    proponent: "Zwei Corp",
    sector: "Technology",
    budget: "1000000",
    submissionDate: "2026-04-16",
    status: "Likely Successful",
    successRate: 85,
    confidence: 90,
    analysisDate: "2026-04-15",
  };

  it("renders all three buttons", () => {
    render(<ButtonsGroup selectedProject={selectedProject} />);
    expect(screen.getByText("View AI Recommendations")).toBeInTheDocument();
    expect(screen.getByText("Export Full Result")).toBeInTheDocument();
    expect(screen.getByText("Upload Another Proposal")).toBeInTheDocument();
  });

  it("navigates to recommendation path when clicking 'View AI Recommendations'", () => {
    render(<ButtonsGroup selectedProject={selectedProject} />);
    fireEvent.click(screen.getByText("View AI Recommendations"));
    expect(pushMock).toHaveBeenCalledWith("/recommendation?projectId=123");
  });

  it("exports PDF when clicking 'Export Full Result'", () => {
    render(<ButtonsGroup selectedProject={selectedProject} />);
    fireEvent.click(screen.getByText("Export Full Result"));
    expect(exportProjectPdfMock).toHaveBeenCalledWith("123");
  });

  it("navigates to upload page when clicking 'Upload Another Proposal'", () => {
    render(<ButtonsGroup selectedProject={selectedProject} />);
    fireEvent.click(screen.getByText("Upload Another Proposal"));
    expect(pushMock).toHaveBeenCalledWith("/upload-project");
  });
});
