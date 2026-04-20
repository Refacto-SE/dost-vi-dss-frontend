/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ExportPopover } from "./ExportPopover";

const customDateRangePickerMock = vi.fn();

vi.mock("lucide-react", () => ({
  Download: () => <span data-testid="download-icon" />,
  FileText: () => <span data-testid="pdf-icon" />,
  FileSpreadsheet: () => <span data-testid="excel-icon" />,
  Calendar: () => <span data-testid="calendar-icon" />,
  Check: () => <span data-testid="check-icon" />,
  X: () => <span data-testid="close-icon" />,
  Loader2: () => <span data-testid="loader-icon" />,
}));

vi.mock("@/components/ui/popover", () => {
  let openState = false;

  return {
    Popover: ({
      open,
      onOpenChange,
      children,
    }: {
      open: boolean;
      onOpenChange: (open: boolean) => void;
      children: React.ReactNode;
    }) => {
      openState = open;
      return (
        <div data-testid="popover-root" data-open={open ? "true" : "false"}>
          <button onClick={() => onOpenChange(!open)}>
            {open ? "Close popover" : "Open popover"}
          </button>
          {children}
        </div>
      );
    },
    PopoverTrigger: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
    PopoverContent: ({ children }: { children: React.ReactNode }) =>
      openState ? <div data-testid="popover-content">{children}</div> : null,
  };
});

vi.mock("@/components/ui/button", () => ({
  Button: ({
    children,
    onClick,
    disabled,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
  }) => (
    <button onClick={onClick} disabled={disabled}>
      {children}
    </button>
  ),
}));

vi.mock("./CustomDateRangePicker", () => ({
  CustomDateRangePicker: (props: Record<string, unknown>) => {
    customDateRangePickerMock(props);
    return (
      <div data-testid="custom-date-picker">
        <button
          onClick={() =>
            (props.setFromDate as (date: Date) => void)(
              new Date("2026-01-01T00:00:00.000Z")
            )
          }
        >
          Pick from
        </button>
        <button
          onClick={() =>
            (props.setToDate as (date: Date) => void)(
              new Date("2026-03-31T00:00:00.000Z")
            )
          }
        >
          Pick to
        </button>
      </div>
    );
  },
}));

describe("ExportPopover", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("calls the count handler when the popover opens", async () => {
    const onDateRangeChange = vi.fn();

    render(
      <ExportPopover
        totalProjects={12}
        onExportPdf={vi.fn()}
        onExportExcel={vi.fn()}
        onDateRangeChange={onDateRangeChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Open popover" }));

    await waitFor(() => {
      expect(onDateRangeChange).toHaveBeenCalledWith(
        "all",
        undefined,
        undefined
      );
    });
  });

  it("disables export buttons when custom range is incomplete", () => {
    render(
      <ExportPopover
        totalProjects={12}
        onExportPdf={vi.fn()}
        onExportExcel={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Open popover" }));
    fireEvent.click(screen.getByRole("button", { name: "Custom" }));

    expect(screen.getByTestId("custom-date-picker")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Export PDF" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Export Excel" })).toBeDisabled();
  });

  it("exports a pdf with the chosen custom dates and resets after success", async () => {
    const onExportPdf = vi.fn().mockResolvedValue(undefined);
    const onDateRangeChange = vi.fn();

    render(
      <ExportPopover
        totalProjects={12}
        onExportPdf={onExportPdf}
        onExportExcel={vi.fn()}
        onDateRangeChange={onDateRangeChange}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Open popover" }));
    fireEvent.click(screen.getByRole("button", { name: "Custom" }));
    fireEvent.click(screen.getByRole("button", { name: "Pick from" }));
    fireEvent.click(screen.getByRole("button", { name: "Pick to" }));

    await waitFor(() => {
      expect(onDateRangeChange).toHaveBeenLastCalledWith(
        "custom",
        new Date("2026-01-01T00:00:00.000Z"),
        new Date("2026-03-31T00:00:00.000Z")
      );
    });

    fireEvent.click(screen.getByRole("button", { name: "Export PDF" }));

    await waitFor(() => {
      expect(onExportPdf).toHaveBeenCalledWith(
        "custom",
        new Date("2026-01-01T00:00:00.000Z"),
        new Date("2026-03-31T00:00:00.000Z")
      );
    });

    await waitFor(() => {
      expect(screen.queryByTestId("popover-content")).not.toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: "Open popover" }));
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText(/all dates/i)).toBeInTheDocument();
  });

  it("shows loading and filtered count messages", () => {
    const { rerender } = render(
      <ExportPopover
        totalProjects={12}
        filteredCount={null}
        isFetchingCount
        onExportPdf={vi.fn()}
        onExportExcel={vi.fn()}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Open popover" }));
    expect(screen.getByText("Counting projects...")).toBeInTheDocument();

    rerender(
      <ExportPopover
        totalProjects={12}
        filteredCount={3}
        onExportPdf={vi.fn()}
        onExportExcel={vi.fn()}
      />
    );

    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText(/all dates/i)).toBeInTheDocument();
  });
});
