/** @vitest-environment jsdom */
import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import { ContributionBar } from "./ContributionBarCard";
import { ContributingFactor } from "@/types/prediction";

describe("ContributionBar", () => {
  const contributingFactors: ContributingFactor[] = [
    { factor: "Funding", success_label: "High" },
    { factor: "Team Experience", success_label: "Medium" },
    { factor: "Market Fit", success_label: "Low" },
  ];

  it("renders the header with BarChart3 icon and title", () => {
    render(<ContributionBar contributingFactors={contributingFactors} />);

    expect(
      screen.getByText(/Contributing Factors to Success Rate/i)
    ).toBeInTheDocument();

    expect(screen.getByText(/AI analysis of key factors/i)).toBeInTheDocument();

    const header = screen
      .getByText(/Contributing Factors to Success Rate/i)
      .closest("div");
    expect(header?.querySelector("svg")).toBeInTheDocument();
  });

  it("renders all contributing factors with correct labels", () => {
    render(<ContributionBar contributingFactors={contributingFactors} />);

    expect(screen.getByText("Funding")).toBeInTheDocument();
    expect(screen.getByText("High")).toBeInTheDocument();

    expect(screen.getByText("Team Experience")).toBeInTheDocument();
    expect(screen.getByText("Medium")).toBeInTheDocument();

    expect(screen.getByText("Market Fit")).toBeInTheDocument();
    expect(screen.getByText("Low")).toBeInTheDocument();
  });
});
