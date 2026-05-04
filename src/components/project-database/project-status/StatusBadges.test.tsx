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
  it("renders the correct badge for each status label", () => {
    const { rerender } = render(<StatusBadge status="Likely Successful" />);
    expect(screen.getByText("Likely Successful")).toHaveClass("text-green-800");

    rerender(<StatusBadge status="Moderate Risk" />);
    expect(screen.getByText("Moderate Risk")).toHaveClass("text-amber-800");

    rerender(<StatusBadge status="At Risk" />);
    expect(screen.getByText("At Risk")).toHaveClass("text-orange-800");

    rerender(<StatusBadge status="Needs Revision" />);
    expect(screen.getByText("Needs Revision")).toHaveClass("text-rose-800");

    // Also verify that passing an empty status renders nothing
    const { container } = render(<StatusBadge status="" />);
    expect(container).toBeEmptyDOMElement();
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
