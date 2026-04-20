/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SummaryCards } from "./SummaryCards";

vi.mock("lucide-react", () => ({
  Clock: () => <span />,
  Award: () => <span />,
  XCircle: () => <span />,
  LogOut: () => <span />,
}));

vi.mock("@/components/ui/card", () => ({
  Card: ({
    children,
    className,
    onClick,
  }: {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
  }) => (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  ),
  CardContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
}));

vi.mock("@/components/ui/skeleton", () => ({
  Skeleton: () => <div data-testid="skeleton" />,
}));

describe("SummaryCards", () => {
  const statusCounts = {
    INPROGRESS: 4,
    GRADUATED: 3,
    TERMINATED: 2,
    WITHDRAWN: 1,
  };

  it("renders the counts and lets the user pick a status", () => {
    const onStatusSelect = vi.fn();

    render(
      <SummaryCards
        statusCounts={statusCounts}
        selectedStatus={null}
        onStatusSelect={onStatusSelect}
      />
    );

    expect(screen.getByText("Ongoing")).toBeInTheDocument();
    expect(screen.getByText("Graduated")).toBeInTheDocument();
    expect(screen.getByText("Terminated")).toBeInTheDocument();
    expect(screen.getByText("Withdrawn")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /ongoing/i }));
    fireEvent.click(screen.getByRole("button", { name: /graduated/i }));
    fireEvent.click(screen.getByRole("button", { name: /terminated/i }));
    fireEvent.click(screen.getByRole("button", { name: /withdrawn/i }));

    expect(onStatusSelect).toHaveBeenNthCalledWith(1, "INPROGRESS");
    expect(onStatusSelect).toHaveBeenNthCalledWith(2, "GRADUATED");
    expect(onStatusSelect).toHaveBeenNthCalledWith(3, "TERMINATED");
    expect(onStatusSelect).toHaveBeenNthCalledWith(4, "WITHDRAWN");
  });

  it("shows loading skeletons and keeps the selected card highlighted", () => {
    render(
      <SummaryCards
        statusCounts={statusCounts}
        isLoading
        selectedStatus="GRADUATED"
        onStatusSelect={vi.fn()}
      />
    );

    expect(screen.getAllByTestId("skeleton")).toHaveLength(4);
    expect(screen.getByRole("button", { name: /graduated/i })).toHaveClass(
      "ring-2",
      "ring-emerald-500/35"
    );
  });

  it("renders zero counts safely", () => {
    render(
      <SummaryCards
        statusCounts={{
          INPROGRESS: 0,
          GRADUATED: 0,
          TERMINATED: 0,
          WITHDRAWN: 0,
        }}
        selectedStatus={null}
        onStatusSelect={vi.fn()}
      />
    );

    expect(screen.getAllByText("0")).toHaveLength(4);
  });
});
