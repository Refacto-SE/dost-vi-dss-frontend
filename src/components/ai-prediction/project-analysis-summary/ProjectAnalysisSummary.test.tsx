/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { AnalysisSummary } from "./ProjectAnalysisSummary";
import { AIAnalysisSummary } from "@/types/prediction";

describe("AnalysisSummary", () => {
  const aiAnalysis: AIAnalysisSummary = {
    strengths: "Strong financial backing and experienced team.",
    areasForAttention: "Limited market presence and regulatory risks.",
    marketAssessment:
      "Growing demand in target sector with moderate competition.",
  };

  it("renders the header with title", () => {
    render(<AnalysisSummary aiAnalysis={aiAnalysis} />);
    expect(screen.getByText("AI Analysis Summary")).toBeInTheDocument();
  });

  it("renders strengths card with text", () => {
    render(<AnalysisSummary aiAnalysis={aiAnalysis} />);
    expect(screen.getByText("Strengths Identified")).toBeInTheDocument();
    expect(screen.getByText(aiAnalysis.strengths)).toBeInTheDocument();
  });

  it("renders areas for attention card with text", () => {
    render(<AnalysisSummary aiAnalysis={aiAnalysis} />);
    expect(screen.getByText("Areas for Attention")).toBeInTheDocument();
    expect(screen.getByText(aiAnalysis.areasForAttention)).toBeInTheDocument();
  });

  it("renders market assessment card with text", () => {
    render(<AnalysisSummary aiAnalysis={aiAnalysis} />);
    expect(screen.getByText("Market Assessment")).toBeInTheDocument();
    expect(screen.getByText(aiAnalysis.marketAssessment)).toBeInTheDocument();
  });
});
