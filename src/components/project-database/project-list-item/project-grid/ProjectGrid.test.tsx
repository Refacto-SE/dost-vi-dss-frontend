/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProjectInfoGrid } from "./ProjectGrid";

const getSuccessRateColorMock = vi.fn();
const formatBudgetMock = vi.fn();
const formatDateMock = vi.fn();
const formatTimeMock = vi.fn();

let selectState: {
  value?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
} = {};

vi.mock("lucide-react", () => ({
  Leaf: () => <span />,
  Wallet: () => <span />,
  Gauge: () => <span />,
  Calendar: () => <span />,
  Clock: () => <span />,
  Award: () => <span />,
  XCircle: () => <span />,
}));

vi.mock("@/components/ui/select", () => ({
  Select: ({
    value,
    onValueChange,
    disabled,
    children,
  }: {
    value?: string;
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    children: React.ReactNode;
  }) => {
    selectState = { value, onValueChange, disabled };
    return <div>{children}</div>;
  },
  SelectTrigger: ({ children, ...props }: { children: React.ReactNode }) => (
    <button disabled={selectState.disabled} {...props}>
      {children}
    </button>
  ),
  SelectValue: () => <span>{selectState.value}</span>,
  SelectContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  SelectItem: ({
    value,
    children,
  }: {
    value: string;
    children: React.ReactNode;
  }) => (
    <button
      onClick={() => {
        if (!selectState.disabled) {
          selectState.onValueChange?.(value);
        }
      }}
    >
      {children}
    </button>
  ),
}));

vi.mock("@/utils/project-database/projectDatabaseHelper", () => ({
  getSuccessRateColor: (...args: unknown[]) => getSuccessRateColorMock(...args),
  formatBudget: (...args: unknown[]) => formatBudgetMock(...args),
  formatDate: (...args: unknown[]) => formatDateMock(...args),
  formatTime: (...args: unknown[]) => formatTimeMock(...args),
}));

describe("ProjectInfoGrid", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getSuccessRateColorMock.mockReturnValue("text-green-600");
    formatBudgetMock.mockReturnValue("PHP 100,000.00");
    formatDateMock.mockReturnValue("Apr 13, 2026");
    formatTimeMock.mockReturnValue("12:00 PM");
  });

  it("renders the formatted project values and success color", () => {
    render(
      <ProjectInfoGrid
        sector="Energy"
        budget={100000}
        lastUpdated="2026-04-13T00:00:00.000Z"
        successRate={82}
        status="INPROGRESS"
        onStatusChange={vi.fn()}
        isStatusDisabled={false}
      />
    );

    expect(screen.getByText("Energy")).toBeInTheDocument();
    expect(screen.getByText("PHP 100,000.00")).toBeInTheDocument();
    expect(screen.getByText("Apr 13, 2026")).toBeInTheDocument();
    expect(screen.getByText("12:00 PM")).toBeInTheDocument();
    expect(screen.getByText("82%")).toHaveClass("text-green-600");
  });

  it("changes the project status and respects the disabled state", () => {
    const onStatusChange = vi.fn();
    const { rerender } = render(
      <ProjectInfoGrid
        sector="Energy"
        budget={100000}
        lastUpdated="2026-04-13T00:00:00.000Z"
        successRate={82}
        status="INPROGRESS"
        onStatusChange={onStatusChange}
        isStatusDisabled={false}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /graduated/i }));
    expect(onStatusChange).toHaveBeenCalledWith("GRADUATED");

    rerender(
      <ProjectInfoGrid
        sector="Energy"
        budget={100000}
        lastUpdated="2026-04-13T00:00:00.000Z"
        successRate={82}
        status="INPROGRESS"
        onStatusChange={onStatusChange}
        isStatusDisabled
      />
    );

    expect(screen.getByRole("button", { name: "INPROGRESS" })).toBeDisabled();
  });

  it("does not change the status when the select is disabled", () => {
    const onStatusChange = vi.fn();

    render(
      <ProjectInfoGrid
        sector="Energy"
        budget={100000}
        lastUpdated="2026-04-13T00:00:00.000Z"
        successRate={82}
        status="INPROGRESS"
        onStatusChange={onStatusChange}
        isStatusDisabled
      />
    );

    fireEvent.click(screen.getByRole("button", { name: /graduated/i }));

    expect(onStatusChange).not.toHaveBeenCalled();
  });

  it("adds the tour anchor when needed", () => {
    const { container } = render(
      <ProjectInfoGrid
        sector="Energy"
        budget={100000}
        lastUpdated="2026-04-13T00:00:00.000Z"
        successRate={82}
        status="INPROGRESS"
        onStatusChange={vi.fn()}
        isStatusDisabled={false}
        dataTourAnchor
      />
    );

    expect(
      container.querySelector('[data-tour="project-database-row-status"]')
    ).toBeInTheDocument();
  });
});
