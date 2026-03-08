import { format, subMonths, subYears, startOfDay, endOfDay } from "date-fns";
import {
  ExportProjectsParams,
  ProjectExportData,
} from "@/services/project-export.service";
import { DateRangeOption } from "@/components/project-database/project-list/export-popover";
import {
  formatBudgetWithPeso,
  formatDateString,
} from "@/utils/pdf-export/exportHelper";

export const getExportParams = (
  range: DateRangeOption,
  fromDate?: Date,
  toDate?: Date
): ExportProjectsParams => {
  if (range === "custom" && fromDate && toDate) {
    return {
      startDate: format(fromDate, "yyyy-MM-dd"),
      endDate: format(toDate, "yyyy-MM-dd"),
    };
  }

  const rangeMap: Record<string, string> = {
    all: "all",
    "3m": "quarterly",
    "6m": "semiannual",
    "1y": "annual",
  };

  return {
    range: rangeMap[range] || "all",
  };
};

export const getRangeText = (
  range: DateRangeOption,
  fromDate?: Date,
  toDate?: Date
) => {
  if (range === "custom" && fromDate && toDate) {
    return `${format(fromDate, "MMM dd, yyyy")} - ${format(toDate, "MMM dd, yyyy")}`;
  }
  const rangeTextMap: Record<string, string> = {
    all: "All Dates",
    "3m": "Last 3 Months",
    "6m": "Last 6 Months",
    "1y": "Last 1 Year",
  };
  return rangeTextMap[range] || "All Dates";
};

export const filterByDateRange = (
  data: ProjectExportData[],
  range: DateRangeOption,
  fromDate?: Date,
  toDate?: Date
): ProjectExportData[] => {
  const sortByDate = (items: ProjectExportData[]) =>
    [...items].sort(
      (a, b) =>
        new Date(a.evaluated_at).getTime() - new Date(b.evaluated_at).getTime()
    );

  if (range === "all") return sortByDate(data);

  let start: Date;
  let end: Date;
  const now = new Date();

  if (range === "custom" && fromDate && toDate) {
    start = startOfDay(fromDate);
    end = endOfDay(toDate);
  } else {
    end = endOfDay(now);
    switch (range) {
      case "3m":
        start = startOfDay(subMonths(now, 3));
        break;
      case "6m":
        start = startOfDay(subMonths(now, 6));
        break;
      case "1y":
        start = startOfDay(subYears(now, 1));
        break;
      default:
        return data;
    }
  }

  return sortByDate(
    data.filter((item) => {
      if (!item.evaluated_at) return false;
      const evalDate = new Date(item.evaluated_at);
      return evalDate >= start && evalDate <= end;
    })
  );
};

export const cellBorder = {
  topBorderStyle: "thin" as const,
  topBorderColor: "#000000",
  bottomBorderStyle: "thin" as const,
  bottomBorderColor: "#000000",
  leftBorderStyle: "thin" as const,
  leftBorderColor: "#000000",
  rightBorderStyle: "thin" as const,
  rightBorderColor: "#000000",
};

const thickTop = { topBorderStyle: "thin" as const, topBorderColor: "#000000" };
const thickBottom = {
  bottomBorderStyle: "thin" as const,
  bottomBorderColor: "#000000",
};
const thickLeft = {
  leftBorderStyle: "thin" as const,
  leftBorderColor: "#000000",
};
const thickRight = {
  rightBorderStyle: "thin" as const,
  rightBorderColor: "#000000",
};

export const EXCEL_SCHEMA = [
  {
    column: "Project Name",
    type: String,
    value: (item: ProjectExportData) => item.project_title || "",
    width: 25,
    align: "left" as const,
    alignVertical: "center" as const,
    wrap: true,
  },
  {
    column: "Proponent",
    type: String,
    value: (item: ProjectExportData) => item.company_name || "",
    width: 20,
    align: "left" as const,
    alignVertical: "center" as const,
    wrap: true,
  },
  {
    column: "Sector",
    type: String,
    value: (item: ProjectExportData) => item.sector || "",
    width: 15,
    align: "left" as const,
    alignVertical: "center" as const,
    wrap: true,
  },
  {
    column: "Budget",
    type: String,
    value: (item: ProjectExportData) => formatBudgetWithPeso(item.budget),
    width: 15,
    align: "right" as const,
    alignVertical: "center" as const,
    wrap: true,
  },
  {
    column: "Success Rate",
    type: String,
    value: (item: ProjectExportData) => `${item.success_score.toFixed(2)}%`,
    width: 10,
    align: "center" as const,
    alignVertical: "center" as const,
    wrap: true,
  },
  {
    column: "Status Label",
    type: String,
    value: (item: ProjectExportData) => item.status_label || "",
    width: 12,
    align: "center" as const,
    alignVertical: "center" as const,
    wrap: true,
  },
  {
    column: "Project Status",
    type: String,
    value: (item: ProjectExportData) => item.project_status || "",
    width: 12,
    align: "center" as const,
    alignVertical: "center" as const,
    wrap: true,
  },
  {
    column: "Evaluated Date",
    type: String,
    value: (item: ProjectExportData) => formatDateString(item.evaluated_at),
    width: 13,
    align: "center" as const,
    alignVertical: "center" as const,
    wrap: true,
  },
];

export const buildExcelRows = (
  data: ProjectExportData[],
  dateRangeText: string
) => {
  const totalCols = EXCEL_SCHEMA.length;

  const makeSpannedRow = (
    value: string | null,
    style: Record<string, unknown> = {}
  ) => {
    const first =
      value !== null
        ? { value, type: String, span: totalCols, ...style }
        : { value: "", span: totalCols };
    const rest = Array.from({ length: totalCols - 1 }, () => null);
    return [first, ...rest];
  };

  const headerRows = [
    makeSpannedRow("Republic of the Philippines", {
      align: "center",
      alignVertical: "center",
    }),
    makeSpannedRow("Department of Science and Technology – Region VI", {
      fontWeight: "bold",
      align: "center",
      alignVertical: "center",
    }),
    makeSpannedRow("Decision Support System", {
      align: "center",
      alignVertical: "center",
    }),
    makeSpannedRow(null),
    makeSpannedRow("Evaluated Projects", {
      fontWeight: "bold",
      fontSize: 14,
      align: "center",
      alignVertical: "center",
    }),
    makeSpannedRow(`Date Range: ${dateRangeText}`, {
      align: "center",
      alignVertical: "center",
    }),
    makeSpannedRow(null),
  ];

  const columnHeaderRow = EXCEL_SCHEMA.map((col, index) => {
    let styles: Record<string, unknown> = { ...cellBorder, ...thickTop };

    if (index === 0) {
      styles = { ...styles, ...thickLeft };
    }
    if (index === EXCEL_SCHEMA.length - 1) {
      styles = { ...styles, ...thickRight };
    }

    return {
      value: col.column,
      type: String,
      fontWeight: "bold" as const,
      backgroundColor: "#f3f4f6",
      align: "center" as const,
      alignVertical: "center" as const,
      ...styles,
    };
  });

  const dataRows = data.map((item, rowIndex) => {
    const isLastRow = rowIndex === data.length - 1;

    return EXCEL_SCHEMA.map((col, colIndex) => {
      let styles: Record<string, unknown> = { ...cellBorder };

      if (colIndex === 0) {
        styles = { ...styles, ...thickLeft };
      }
      if (colIndex === EXCEL_SCHEMA.length - 1) {
        styles = { ...styles, ...thickRight };
      }
      if (isLastRow) {
        styles = { ...styles, ...thickBottom };
      }

      return {
        value: col.value(item),
        type: String,
        align: col.align,
        alignVertical: col.alignVertical,
        ...("wrap" in col && { wrap: col.wrap }),
        ...styles,
      };
    });
  });

  return [...headerRows, columnHeaderRow, ...dataRows];
};
