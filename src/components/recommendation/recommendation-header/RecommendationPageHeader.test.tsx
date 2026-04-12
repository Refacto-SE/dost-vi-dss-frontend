/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
  Lightbulb: ({ className }: { className?: string }) => (
    <svg data-testid="lightbulb-icon" className={className} />
  ),
}));

import { RecommendationPageHeader } from "./RecommendationPageHeader";

describe("RecommendationPageHeader", () => {
  it("renders the recommendations heading, description, and icon", () => {
    render(<RecommendationPageHeader />);

    expect(
      screen.getByRole("heading", { name: "AI-Generated Recommendations" })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Actionable insights to improve your project's success probability"
      )
    ).toBeInTheDocument();
    expect(screen.getByTestId("lightbulb-icon")).toBeInTheDocument();
    expect(screen.getByTestId("lightbulb-icon")).toHaveClass(
      "w-8",
      "h-8",
      "text-accent"
    );
  });
});
