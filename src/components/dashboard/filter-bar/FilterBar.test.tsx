/** @vitest-environment jsdom */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { FilterBar } from "./FilterBar";
import { subDays, subMonths } from "date-fns";

describe("FilterBar", () => {
  const setActiveRange = vi.fn();
  const setDateRange = vi.fn();

  const setup = (
    activeRange = "all",
    dateRange = { from: undefined, to: undefined }
  ) =>
    render(
      <FilterBar
        activeRange={activeRange}
        setActiveRange={setActiveRange}
        dateRange={dateRange}
        setDateRange={setDateRange}
      />
    );

  it("sets filter to 'all' ", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: /All/i }));
    expect(setActiveRange).toHaveBeenCalledWith("all");
    expect(setDateRange).toHaveBeenCalledWith({
      from: undefined,
      to: undefined,
    });
  });

  it("set filter to '30 days'", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: /30 Days/i }));

    expect(setActiveRange).toHaveBeenCalledWith("30days");

    const lastCall = setDateRange.mock.calls.at(-1)?.[0];
    const today = new Date();
    const expectedFrom = subDays(today, 30);
    expect(lastCall).toBeDefined();
    expect(lastCall!.from.toDateString()).toBe(expectedFrom.toDateString());

    expect(lastCall.from.toDateString()).toBe(expectedFrom.toDateString());
    expect(lastCall.to.toDateString()).toBe(today.toDateString());
  });

  it("set filter to '3 months'", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: /3 Months/i }));

    expect(setActiveRange).toHaveBeenCalledWith("3months");

    const lastCall = setDateRange.mock.calls.at(-1)?.[0];
    const today = new Date();
    const expectedFrom = subMonths(today, 3);

    expect(lastCall).toBeDefined();
    expect(lastCall!.from.toDateString()).toBe(expectedFrom.toDateString());
    expect(lastCall!.to.toDateString()).toBe(today.toDateString());
  });

  it("set filter to '6 months'", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: /6 Months/i }));

    expect(setActiveRange).toHaveBeenCalledWith("6months");

    const lastCall = setDateRange.mock.calls.at(-1)?.[0];
    const today = new Date();
    const expectedFrom = subMonths(today, 6);

    expect(lastCall).toBeDefined();
    expect(lastCall!.from.toDateString()).toBe(expectedFrom.toDateString());
    expect(lastCall!.to.toDateString()).toBe(today.toDateString());
  });

  it("set filter to '1 year'", async () => {
    setup();
    await userEvent.click(screen.getByRole("button", { name: /1 Year/i }));

    expect(setActiveRange).toHaveBeenCalledWith("1year");

    const lastCall = setDateRange.mock.calls.at(-1)?.[0];
    const today = new Date();
    const expectedFrom = subMonths(today, 12);

    expect(lastCall).toBeDefined();
    expect(lastCall!.from.toDateString()).toBe(expectedFrom.toDateString());
    expect(lastCall!.to.toDateString()).toBe(today.toDateString());
  });
});
