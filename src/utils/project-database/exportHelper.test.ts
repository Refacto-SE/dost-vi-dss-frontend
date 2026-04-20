import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  EXCEL_SCHEMA,
  buildExcelRows,
  filterByDateRange,
  getExportParams,
  getRangeText,
} from "./exportHelper";

const formatBudgetWithPesoMock = vi.hoisted(() => vi.fn());
const formatDateStringMock = vi.hoisted(() => vi.fn());

vi.mock("@/utils/pdf-export/exportHelper", () => ({
  formatBudgetWithPeso: (...args: unknown[]) =>
    formatBudgetWithPesoMock(...args),
  formatDateString: (...args: unknown[]) => formatDateStringMock(...args),
}));

function createProjectExportData(
  overrides: Partial<{
    project_title: string;
    company_name: string;
    sector: string;
    budget: string | number;
    success_score: number;
    status_label: string;
    evaluated_at: string;
    project_status: string;
  }> = {}
) {
  return {
    project_title: "Project Alpha",
    company_name: "ABC Corporation",
    sector: "Agriculture",
    budget: 500000,
    success_score: 82.5,
    status_label: "Passed",
    evaluated_at: "2026-04-10T09:00:00.000Z",
    project_status: "GRADUATED",
    ...overrides,
  };
}

describe("exportHelper", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    formatBudgetWithPesoMock.mockImplementation((value) => `PHP ${value}`);
    formatDateStringMock.mockImplementation((value) => `DATE ${value}`);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("builds export params for custom and preset ranges", () => {
    expect(
      getExportParams("custom", new Date("2026-01-01"), new Date("2026-01-31"))
    ).toEqual({
      startDate: "2026-01-01",
      endDate: "2026-01-31",
    });

    expect(getExportParams("3m")).toEqual({ range: "quarterly" });
    expect(getExportParams("6m")).toEqual({ range: "semiannual" });
    expect(getExportParams("1y")).toEqual({ range: "annual" });
    expect(getExportParams("all")).toEqual({ range: "all" });
  });

  it("returns readable date range labels", () => {
    expect(
      getRangeText("custom", new Date("2026-02-01"), new Date("2026-02-15"))
    ).toBe("Feb 01, 2026 - Feb 15, 2026");

    expect(getRangeText("3m")).toBe("Last 3 Months");
    expect(getRangeText("6m")).toBe("Last 6 Months");
    expect(getRangeText("1y")).toBe("Last 1 Year");
    expect(getRangeText("all")).toBe("All-Time");
  });

  it("sorts all exported projects by evaluated date", () => {
    const data = [
      createProjectExportData({
        project_title: "Project C",
        evaluated_at: "2026-04-12T00:00:00.000Z",
      }),
      createProjectExportData({
        project_title: "Project A",
        evaluated_at: "2026-04-01T00:00:00.000Z",
      }),
      createProjectExportData({
        project_title: "Project B",
        evaluated_at: "2026-04-05T00:00:00.000Z",
      }),
    ];

    const result = filterByDateRange(data, "all");

    expect(result.map((item) => item.project_title)).toEqual([
      "Project A",
      "Project B",
      "Project C",
    ]);
  });

  it("filters projects inside a custom date range and skips empty dates", () => {
    const data = [
      createProjectExportData({
        project_title: "Inside Range",
        evaluated_at: "2026-03-15T10:00:00.000Z",
      }),
      createProjectExportData({
        project_title: "Too Early",
        evaluated_at: "2026-02-27T12:00:00.000Z",
      }),
      createProjectExportData({
        project_title: "No Date",
        evaluated_at: "",
      }),
    ];

    const result = filterByDateRange(
      data,
      "custom",
      new Date("2026-03-01"),
      new Date("2026-03-31")
    );

    expect(result.map((item) => item.project_title)).toEqual(["Inside Range"]);
  });

  it("filters projects for relative date ranges", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-13T12:00:00.000Z"));

    const data = [
      createProjectExportData({
        project_title: "Recent",
        evaluated_at: "2026-03-20T00:00:00.000Z",
      }),
      createProjectExportData({
        project_title: "Old",
        evaluated_at: "2025-12-01T00:00:00.000Z",
      }),
    ];

    const result = filterByDateRange(data, "3m");

    expect(result.map((item) => item.project_title)).toEqual(["Recent"]);
  });

  it("builds excel rows with headers, column labels, and data rows", () => {
    const rows = buildExcelRows(
      [
        createProjectExportData({
          project_title: "Project One",
          success_score: 91.234,
          evaluated_at: "2026-04-11T00:00:00.000Z",
        }),
      ],
      "Last 3 Months"
    );

    expect(rows).toHaveLength(9);
    expect(rows[0]?.[0]).toMatchObject({
      value: "Republic of the Philippines",
      span: EXCEL_SCHEMA.length,
    });
    expect(rows[5]?.[0]).toMatchObject({
      value: "Date Range: Last 3 Months",
    });
    expect(rows[8]?.[0]).toMatchObject({
      value: "Project One",
      leftBorderStyle: "thin",
    });
    expect(rows[8]?.[3]).toMatchObject({
      value: "PHP 500000",
      align: "right",
    });
    expect(rows[8]?.[4]).toMatchObject({
      value: "91.23%",
    });
    expect(rows[8]?.[7]).toMatchObject({
      value: "DATE 2026-04-11T00:00:00.000Z",
    });

    expect(formatBudgetWithPesoMock).toHaveBeenCalledWith(500000);
    expect(formatDateStringMock).toHaveBeenCalledWith(
      "2026-04-11T00:00:00.000Z"
    );
  });
});
