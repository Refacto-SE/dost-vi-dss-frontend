/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => (
    <div data-testid="skeleton" className={className} />
  ),
}));

vi.mock("@/components/ui/card", () => ({
  Card: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="card">{children}</div>
  ),
  CardContent: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="card-content">{children}</div>
  ),
  CardHeader: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="card-header">{children}</div>
  ),
}));

vi.mock("@/components/ui/alert", () => ({
  Alert: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="alert">{children}</div>
  ),
  AlertDescription: ({ children }: { children: React.ReactNode }) => (
    <div data-testid="alert-description">{children}</div>
  ),
}));

import {
  RecommendationsContentSkeleton,
  RecommendationsErrorState,
  RecommendationsPageSkeleton,
} from "./RecommendationsPageStates";

describe("RecommendationsPageStates", () => {
  it("renders the content skeleton placeholders", () => {
    render(<RecommendationsContentSkeleton />);

    expect(screen.getAllByTestId("card")).toHaveLength(4);
    expect(screen.getAllByTestId("skeleton")).toHaveLength(24);
  });

  it("renders the full page skeleton placeholders", () => {
    render(<RecommendationsPageSkeleton />);

    expect(screen.getAllByTestId("card")).toHaveLength(4);
    expect(screen.getAllByTestId("skeleton")).toHaveLength(28);
  });

  it("renders the error state message", () => {
    render(
      <RecommendationsErrorState error={new Error("Network request failed")} />
    );

    expect(screen.getByTestId("alert")).toBeInTheDocument();
    expect(
      screen.getByText("Failed to load recommendations.")
    ).toBeInTheDocument();
    expect(screen.getByText("Network request failed")).toBeInTheDocument();
  });
});
