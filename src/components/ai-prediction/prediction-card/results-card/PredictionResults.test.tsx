/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { PredictionResults } from "./PredictionResults";
import type { ProjectProposal } from "@/types/prediction";

describe("PredictionResults", () => {
  const selectedProject: ProjectProposal = {
    id: "proj-1",
    title: "Project A",
    proponent: "Proponent A",
    sector: "Sector A",
    budget: "1000",
    status: "Likely Successful",
    successRate: 75,
    confidence: 85,
    submissionDate: "2026-04-16",
  };

  it("renders prediction results with correct values", () => {
    render(<PredictionResults selectedProject={selectedProject} />);

    expect(screen.getByText("Prediction Results")).toBeInTheDocument();
    expect(screen.getByLabelText("75.00%")).toBeInTheDocument();
    expect(screen.getByText("Success Rate")).toBeInTheDocument();
    expect(screen.getByText("Likely Successful")).toBeInTheDocument();
    expect(screen.getByLabelText("85.00%")).toBeInTheDocument();
  });
});
