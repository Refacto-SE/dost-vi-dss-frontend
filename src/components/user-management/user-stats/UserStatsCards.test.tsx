/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lucide-react", () => ({
  BarChart3: () => <span data-testid="bar-chart-icon" />,
  ClipboardCheck: () => <span data-testid="clipboard-check-icon" />,
  ShieldCheck: () => <span data-testid="shield-check-icon" />,
  Users: () => <span data-testid="users-icon" />,
}));

vi.mock("@/components/ui/card", () => ({
  Card: ({
    children,
    className,
  }: {
    children: React.ReactNode;
    className?: string;
  }) => (
    <div data-testid="card" className={className}>
      {children}
    </div>
  ),
}));

vi.mock("@/components/ui/skeleton", () => ({
  Skeleton: ({ className }: { className?: string }) => (
    <div data-testid="skeleton" className={className} />
  ),
}));

import { UserStatsCards } from "./UserStatsCards";

describe("UserStatsCards", () => {
  it("renders all stat labels and formatted values", () => {
    render(
      <UserStatsCards
        totalUsers={1234}
        adminCount={12}
        evaluatorCount={340}
        totalEvaluations={5678}
      />
    );

    expect(screen.getByText("Total Users")).toBeInTheDocument();
    expect(screen.getByText("Administrators")).toBeInTheDocument();
    expect(screen.getByText("Evaluators")).toBeInTheDocument();
    expect(screen.getByText("Total Evaluations")).toBeInTheDocument();

    expect(screen.getByText("1,234")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("340")).toBeInTheDocument();
    expect(screen.getByText("5,678")).toBeInTheDocument();
  });

  it("renders one icon for each stat card", () => {
    render(
      <UserStatsCards
        totalUsers={10}
        adminCount={2}
        evaluatorCount={5}
        totalEvaluations={25}
      />
    );

    expect(screen.getByTestId("users-icon")).toBeInTheDocument();
    expect(screen.getByTestId("shield-check-icon")).toBeInTheDocument();
    expect(screen.getByTestId("clipboard-check-icon")).toBeInTheDocument();
    expect(screen.getByTestId("bar-chart-icon")).toBeInTheDocument();
  });

  it("shows loading skeletons instead of values when loading", () => {
    render(
      <UserStatsCards
        totalUsers={10}
        adminCount={2}
        evaluatorCount={5}
        totalEvaluations={25}
        isLoading
      />
    );

    expect(screen.getAllByTestId("skeleton")).toHaveLength(4);
    expect(screen.queryByText("10")).not.toBeInTheDocument();
    expect(screen.queryByText("2")).not.toBeInTheDocument();
    expect(screen.queryByText("5")).not.toBeInTheDocument();
    expect(screen.queryByText("25")).not.toBeInTheDocument();
  });
});
