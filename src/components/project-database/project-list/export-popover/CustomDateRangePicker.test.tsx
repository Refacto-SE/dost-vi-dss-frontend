/** @vitest-environment jsdom */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { CustomDateRangePicker } from "./CustomDateRangePicker";

const calendarPropsMock = vi.fn();

vi.mock("lucide-react", () => ({
  Calendar: () => <span data-testid="calendar-icon" />,
}));

vi.mock("@/components/ui/calendar", () => ({
  Calendar: (props: Record<string, unknown>) => {
    calendarPropsMock(props);
    return (
      <div data-testid="calendar">
        <button
          onClick={() =>
            (props.onSelect as (date: Date) => void)(
              new Date("2026-04-13T00:00:00.000Z")
            )
          }
        >
          Select date
        </button>
      </div>
    );
  },
}));

describe("CustomDateRangePicker", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows placeholders when no dates are selected", () => {
    render(
      <CustomDateRangePicker
        setFromDate={vi.fn()}
        setToDate={vi.fn()}
        activeDatePicker={null}
        setActiveDatePicker={vi.fn()}
      />
    );

    expect(screen.getAllByText("dd/mm/yyyy")).toHaveLength(2);
  });

  it("toggles the active picker when the buttons are clicked", () => {
    const setActiveDatePicker = vi.fn();

    render(
      <CustomDateRangePicker
        setFromDate={vi.fn()}
        setToDate={vi.fn()}
        activeDatePicker={null}
        setActiveDatePicker={setActiveDatePicker}
      />
    );

    const [fromButton, toButton] = screen.getAllByRole("button", {
      name: "dd/mm/yyyy",
    });

    fireEvent.click(fromButton);
    fireEvent.click(toButton);

    expect(setActiveDatePicker).toHaveBeenNthCalledWith(1, "from");
    expect(setActiveDatePicker).toHaveBeenNthCalledWith(2, "to");
  });

  it("closes the active picker when the same button is clicked again", () => {
    const setActiveDatePicker = vi.fn();

    render(
      <CustomDateRangePicker
        setFromDate={vi.fn()}
        setToDate={vi.fn()}
        activeDatePicker="from"
        setActiveDatePicker={setActiveDatePicker}
      />
    );

    const [fromButton] = screen.getAllByRole("button", { name: "dd/mm/yyyy" });
    fireEvent.click(fromButton);

    expect(setActiveDatePicker).toHaveBeenCalledWith(null);
  });

  it("sets the from date and moves to the to picker", () => {
    const setFromDate = vi.fn();
    const setActiveDatePicker = vi.fn();

    render(
      <CustomDateRangePicker
        setFromDate={setFromDate}
        setToDate={vi.fn()}
        activeDatePicker="from"
        setActiveDatePicker={setActiveDatePicker}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Select date" }));

    expect(setFromDate).toHaveBeenCalledWith(
      new Date("2026-04-13T00:00:00.000Z")
    );
    expect(setActiveDatePicker).toHaveBeenCalledWith("to");
  });

  it("sets the to date, closes the picker, and blocks dates before the from date", () => {
    const setToDate = vi.fn();
    const setActiveDatePicker = vi.fn();
    const fromDate = new Date("2026-04-10T00:00:00.000Z");

    render(
      <CustomDateRangePicker
        fromDate={fromDate}
        setFromDate={vi.fn()}
        setToDate={setToDate}
        activeDatePicker="to"
        setActiveDatePicker={setActiveDatePicker}
      />
    );

    fireEvent.click(screen.getByRole("button", { name: "Select date" }));

    expect(setToDate).toHaveBeenCalledWith(
      new Date("2026-04-13T00:00:00.000Z")
    );
    expect(setActiveDatePicker).toHaveBeenCalledWith(null);

    const toCalendarProps = calendarPropsMock.mock.calls[0]?.[0] as {
      disabled?: (date: Date) => boolean;
    };

    expect(
      toCalendarProps.disabled?.(new Date("2026-04-09T00:00:00.000Z"))
    ).toBe(true);
    expect(
      toCalendarProps.disabled?.(new Date("2026-04-11T00:00:00.000Z"))
    ).toBe(false);
  });
});
