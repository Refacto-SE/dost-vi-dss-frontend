/** @vitest-environment jsdom */
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SuccessRateGraph } from "./SuccessRateGraph";
import "@testing-library/jest-dom";

describe("SuccessRateGraph", () => {
  const granularityOptions = [
    { value: "auto", label: "Auto", detail: "Monthly" },
    { value: "monthly", label: "Monthly" },
    { value: "quarterly", label: "Quarterly" },
    { value: "yearly", label: "Yearly" },
  ];

  it("renders empty state when no trend data", () => {
    render(
      <SuccessRateGraph
        trendDescription=""
        granularityOptions={granularityOptions}
        trendViewOverride="auto"
        setTrendViewOverride={vi.fn()}
        filteredTrend={[]}
      />
    );

    expect(screen.getByText(/No Data Available/i)).toBeInTheDocument();
    expect(
      screen.getByText(/No trend data for the selected period/i)
    ).toBeInTheDocument();
  });

  it("renders granularity buttons and calls setTrendViewOverride on click", async () => {
    const setTrendViewOverride = vi.fn();

    render(
      <SuccessRateGraph
        trendDescription="Custom description"
        granularityOptions={granularityOptions}
        trendViewOverride="auto"
        setTrendViewOverride={setTrendViewOverride}
        filteredTrend={[]}
      />
    );

    const filterBar = document.getElementById("dash-success-trend-filter")!;
    const monthlyBtn = within(filterBar).getByRole("button", {
      name: /^Monthly$/,
    });

    await userEvent.click(monthlyBtn);

    expect(setTrendViewOverride).toHaveBeenCalledWith("monthly");
  });

  it("renders chart when trend data is provided", () => {
    const trendData = [
      { monthLabel: "Jan", rate: 75 },
      { monthLabel: "Feb", rate: 80 },
    ];

    render(
      <SuccessRateGraph
        trendDescription=""
        granularityOptions={granularityOptions}
        trendViewOverride="auto"
        setTrendViewOverride={vi.fn()}
        filteredTrend={trendData}
      />
    );
    expect(screen.queryByText(/No Data Available/i)).not.toBeInTheDocument();

    const chart = document.getElementById("dash-graph-chart");
    expect(chart).toBeInTheDocument();
  });
});
