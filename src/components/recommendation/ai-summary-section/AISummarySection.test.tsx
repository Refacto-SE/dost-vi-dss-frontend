/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AISummarySection } from "./AISummarySection";

describe("AISummarySection", () => {
  it("renders the AI summary content", () => {
    render(
      <AISummarySection
        aiSummary={{
          content: "  This project shows strong operational readiness.  ",
          generated_at: "2026-04-12T00:00:00.000Z",
        }}
      />
    );

    expect(screen.getByText("AI Insights")).toBeInTheDocument();
    expect(
      screen.getByText("This project shows strong operational readiness.")
    ).toBeInTheDocument();
  });

  it("renders nothing when the AI summary content is empty", () => {
    const { container } = render(
      <AISummarySection
        aiSummary={{
          content: "   ",
          generated_at: "2026-04-12T00:00:00.000Z",
        }}
      />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
