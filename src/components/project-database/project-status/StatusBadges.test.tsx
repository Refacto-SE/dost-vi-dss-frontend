/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ClassificationBadge, StatusBadge } from "./StatusBadges";

vi.mock("@/components/ui/badge", () => ({
  Badge: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => <span className={className}>{children}</span>,
}));

vi.mock("lucide-react", () => ({
  CheckCircle: () => <span />,
  AlertTriangle: () => <span />,
  TrendingUp: () => <span />,
  Clock: () => <span />,
  Award: () => <span />,
  XCircle: () => <span />,
}));

describe("StatusBadges", () => {
  it("uses the success rate when no status label is provided", () => {
    const { rerender } = render(<StatusBadge status="" successRate={75} />);

    expect(screen.getByText("Successful")).toHaveClass("text-green-700");

    rerender(<StatusBadge status="" successRate={50} />);
    expect(screen.getByText("Moderate Risk")).toHaveClass("text-yellow-800");

    rerender(<StatusBadge status="" successRate={20} />);
    expect(screen.getByText("At Risk")).toHaveClass("text-destructive");
  });

  it("uses the provided status label first", () => {
    render(<StatusBadge status="Predicted Successful" successRate={0} />);

    expect(screen.getByText("Successful")).toBeInTheDocument();
  });

  it("falls back to in-progress when the classification is unknown", () => {
    render(<ClassificationBadge classification={"UNKNOWN" as never} />);

    expect(screen.getByText("In Progress")).toHaveClass("text-blue-700");
  });

  it.each([
    ["GRADUATED", "Graduated (Success)", "text-green-700"],
    ["TERMINATED", "Terminated (Failed)", "text-destructive"],
    ["WITHDRAWN", "Withdrawn (Failed)", "text-orange-700"],
    ["INPROGRESS", "In Progress", "text-blue-700"],
  ] as const)(
    "maps %s to the correct badge text and color",
    (classification, label, colorClass) => {
      render(<ClassificationBadge classification={classification} />);

      expect(screen.getByText(label)).toHaveClass(colorClass);
    }
  );
});
