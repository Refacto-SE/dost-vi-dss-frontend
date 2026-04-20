/** @vitest-environment jsdom */
import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const toastLoadingMock = vi.hoisted(() =>
  vi.fn<(message: string, options?: unknown) => string>(() => "toast-id")
);
const toastSuccessMock = vi.hoisted(() => vi.fn());
const toastErrorMock = vi.hoisted(() => vi.fn());
const exportAllProjectsMock = vi.hoisted(() => vi.fn());
const getExportParamsMock = vi.hoisted(() => vi.fn());
const getRangeTextMock = vi.hoisted(() => vi.fn());
const filterByDateRangeMock = vi.hoisted(() => vi.fn());
const buildExcelRowsMock = vi.hoisted(() => vi.fn());
const writeXlsxFileMock = vi.hoisted(() => vi.fn());
const toBlobMock = vi.hoisted(() => vi.fn());
const pdfMock = vi.hoisted(() =>
  vi.fn<(document: unknown) => { toBlob: typeof toBlobMock }>(() => ({
    toBlob: toBlobMock,
  }))
);

vi.mock("sonner", () => ({
  toast: {
    loading: (message: string, options?: unknown) =>
      toastLoadingMock(message, options),
    success: (message: string, options?: unknown) =>
      toastSuccessMock(message, options),
    error: (message: string, options?: unknown) =>
      toastErrorMock(message, options),
  },
}));

vi.mock("@react-pdf/renderer", () => ({
  pdf: (document: unknown) => pdfMock(document),
}));

vi.mock("write-excel-file/browser", () => ({
  default: (rows: unknown, options: unknown) =>
    writeXlsxFileMock(rows, options),
}));

vi.mock("@/services/project_export.service", () => ({
  projectExportService: {
    exportAllProjects: (params: unknown, signal?: unknown) =>
      exportAllProjectsMock(params, signal),
  },
}));

vi.mock("@/components/project-database/export/ProjectDatabasePDF", () => ({
  default: () => null,
}));

vi.mock("@/utils/project-database/exportHelper", () => ({
  getExportParams: (range: unknown, fromDate?: unknown, toDate?: unknown) =>
    getExportParamsMock(range, fromDate, toDate),
  getRangeText: (range: unknown, fromDate?: unknown, toDate?: unknown) =>
    getRangeTextMock(range, fromDate, toDate),
  filterByDateRange: (
    data: unknown,
    range: unknown,
    fromDate?: unknown,
    toDate?: unknown
  ) => filterByDateRangeMock(data, range, fromDate, toDate),
  buildExcelRows: (data: unknown, dateRangeText: unknown) =>
    buildExcelRowsMock(data, dateRangeText),
  EXCEL_SCHEMA: [{ width: 25 }, { width: 15 }, { width: 12 }],
}));

import { useProjectExport } from "./useProjectExport";

describe("useProjectExport", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useRealTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("skips count fetching when custom dates are incomplete", () => {
    const { result } = renderHook(() => useProjectExport());

    act(() => {
      result.current.fetchExportCount("custom");
    });

    expect(result.current.filteredCount).toBeNull();
    expect(result.current.isFetchingCount).toBe(false);
    expect(exportAllProjectsMock).not.toHaveBeenCalled();
  });

  it("fetches and stores the filtered export count after the debounce delay", async () => {
    vi.useFakeTimers();

    getExportParamsMock.mockReturnValue({ range: "all" });
    exportAllProjectsMock.mockResolvedValue([{ id: 1 }, { id: 2 }, { id: 3 }]);
    filterByDateRangeMock.mockReturnValue([{ id: 1 }, { id: 2 }]);

    const { result } = renderHook(() => useProjectExport());

    act(() => {
      result.current.fetchExportCount("all");
    });

    expect(result.current.isFetchingCount).toBe(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(400);
    });

    expect(result.current.filteredCount).toBe(2);
    expect(result.current.isFetchingCount).toBe(false);

    expect(getExportParamsMock).toHaveBeenCalledWith(
      "all",
      undefined,
      undefined
    );
    expect(exportAllProjectsMock).toHaveBeenCalledWith(
      { range: "all" },
      expect.any(AbortSignal)
    );
    expect(filterByDateRangeMock).toHaveBeenCalledWith(
      [{ id: 1 }, { id: 2 }, { id: 3 }],
      "all",
      undefined,
      undefined
    );
  });

  it("shows a message when there are no pdf rows to export", async () => {
    getExportParamsMock.mockReturnValue({ range: "all" });
    exportAllProjectsMock.mockResolvedValue([{ id: 1 }]);
    filterByDateRangeMock.mockReturnValue([]);

    const { result } = renderHook(() => useProjectExport());

    await act(async () => {
      await result.current.exportToPdf("all");
    });

    expect(toastErrorMock).toHaveBeenCalledWith(
      "No projects found for the selected date range.",
      { id: "toast-id" }
    );
    expect(pdfMock).not.toHaveBeenCalled();
    expect(result.current.isExportingPdf).toBe(false);
  });

  it("exports a pdf file and triggers the browser download", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-13T08:00:00.000Z"));

    const createObjectURLMock = vi.fn(() => "blob:pdf-file");
    const revokeObjectURLMock = vi.fn();
    const originalCreateElement = document.createElement.bind(document);
    const anchor = originalCreateElement("a");
    const clickSpy = vi
      .spyOn(anchor, "click")
      .mockImplementation(() => undefined);

    vi.stubGlobal("URL", {
      ...URL,
      createObjectURL: createObjectURLMock,
      revokeObjectURL: revokeObjectURLMock,
    });

    vi.spyOn(document, "createElement").mockImplementation(((
      tagName: string
    ) => {
      if (tagName === "a") return anchor;
      return originalCreateElement(tagName);
    }) as typeof document.createElement);

    getExportParamsMock.mockReturnValue({ range: "all" });
    getRangeTextMock.mockReturnValue("All-Time");
    exportAllProjectsMock.mockResolvedValue([{ id: 1 }]);
    filterByDateRangeMock.mockReturnValue([{ id: 1 }]);
    toBlobMock.mockResolvedValue(
      new Blob(["pdf-file"], { type: "application/pdf" })
    );

    const { result } = renderHook(() => useProjectExport());

    await act(async () => {
      await result.current.exportToPdf("all");
    });

    expect(pdfMock).toHaveBeenCalledOnce();
    expect(createObjectURLMock).toHaveBeenCalled();
    expect(clickSpy).toHaveBeenCalledOnce();
    expect(revokeObjectURLMock).toHaveBeenCalledWith("blob:pdf-file");
    expect(anchor.download).toBe("Evaluated Projects 2026-04-13.pdf");
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "PDF exported successfully!",
      {
        id: "toast-id",
      }
    );
    expect(result.current.isExportingPdf).toBe(false);
  });

  it("exports an excel file with generated rows and column widths", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-04-13T08:00:00.000Z"));

    getExportParamsMock.mockReturnValue({ range: "all" });
    getRangeTextMock.mockReturnValue("All-Time");
    exportAllProjectsMock.mockResolvedValue([{ id: 1 }]);
    filterByDateRangeMock.mockReturnValue([{ id: 1 }]);
    buildExcelRowsMock.mockReturnValue([["header"], ["row-1"]]);
    writeXlsxFileMock.mockResolvedValue(undefined);

    const { result } = renderHook(() => useProjectExport());

    await act(async () => {
      await result.current.exportToExcel("all");
    });

    expect(buildExcelRowsMock).toHaveBeenCalledWith([{ id: 1 }], "All-Time");
    expect(writeXlsxFileMock).toHaveBeenCalledWith(
      [["header"], ["row-1"]],
      expect.objectContaining({
        columns: [{ width: 25 }, { width: 15 }, { width: 12 }],
        fileName: "Evaluated Projects 2026-04-13.xlsx",
        fontFamily: "Calibri",
        fontSize: 11,
      })
    );
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "Excel exported successfully!",
      { id: "toast-id" }
    );
    expect(result.current.isExportingExcel).toBe(false);
  });
});
