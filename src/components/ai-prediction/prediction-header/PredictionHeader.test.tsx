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
});
