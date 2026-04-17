/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { PredictionPageHeader } from "./PredictionPageHeader";

describe("PredictionPageHeader", () => {
  it("renders the main heading with Brain icon", () => {
    render(<PredictionPageHeader />);

    expect(screen.getByText(/AI Evaluation Result/i)).toBeInTheDocument();

    const headingWrapper = screen
      .getByText(/AI Evaluation Result/i)
      .closest("div");
    expect(headingWrapper?.querySelector("svg")).toBeInTheDocument();
  });

  it("renders the descriptive text", () => {
    render(<PredictionPageHeader />);
    expect(
      screen.getByText(
        "Comprehensive AI analysis of project proposal success probability"
      )
    ).toBeInTheDocument();
  });

  it("applies correct text styles", () => {
    render(<PredictionPageHeader />);
    const heading = screen.getByText("AI Evaluation Result");
    expect(heading).toHaveClass("text-3xl", "font-bold", "text-primary");

    const description = screen.getByText(
      "Comprehensive AI analysis of project proposal success probability"
    );
    expect(description).toHaveClass("text-muted-foreground");
  });
});
