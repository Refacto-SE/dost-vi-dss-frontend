/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SummaryCardsSkeleton } from "./SummaryCardsSkeleton";

const cardMock = vi.fn();
const skeletonMock = vi.fn();

vi.mock("@/components/ui/card", () => ({
  Card: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => {
    cardMock(className);
    return <div data-testid="summary-card">{children}</div>;
  },
  CardContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => {
    skeletonMock(className);
    return <div data-testid="skeleton" className={className} />;
  },
}));

describe("SummaryCardsSkeleton", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders four summary skeleton cards", () => {
    render(<SummaryCardsSkeleton />);

    expect(screen.getAllByTestId("summary-card")).toHaveLength(4);
    expect(cardMock).toHaveBeenCalledTimes(4);
  });

  it("renders the placeholder blocks inside each card", () => {
    render(<SummaryCardsSkeleton />);

    expect(screen.getAllByTestId("skeleton")).toHaveLength(12);
    expect(skeletonMock).toHaveBeenCalledWith(
      "h-10 w-10 rounded-full bg-primary/40"
    );
  });
});
