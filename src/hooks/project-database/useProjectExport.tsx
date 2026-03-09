import { useState, useCallback, useRef } from "react";
import { toast } from "sonner";
import { format } from "date-fns";
import { pdf } from "@react-pdf/renderer";
import writeXlsxFile from "write-excel-file/browser";
import { projectExportService } from "@/services/project_export.service";
import ProjectDatabasePDF from "@/components/project-database/export/ProjectDatabasePDF";
import { DateRangeOption } from "@/components/project-database/project-list/export-popover";
import {
  getExportParams,
  getRangeText,
  filterByDateRange,
  buildExcelRows,
  EXCEL_SCHEMA,
} from "@/utils/project-database/exportHelper";

export function useProjectExport() {
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [isExportingExcel, setIsExportingExcel] = useState(false);
  const [filteredCount, setFilteredCount] = useState<number | null>(null);
  const [isFetchingCount, setIsFetchingCount] = useState(false);

  const debounceTimer = useRef<ReturnType<typeof setTimeout>>(null);
  const abortControllerRef = useRef<AbortController>(null);

  const fetchExportCount = useCallback(
    (range: DateRangeOption, fromDate?: Date, toDate?: Date) => {
      if (debounceTimer.current) clearTimeout(debounceTimer.current);
      if (abortControllerRef.current) abortControllerRef.current.abort();

      if (range === "custom" && (!fromDate || !toDate)) {
        setFilteredCount(null);
        return;
      }

      setIsFetchingCount(true);

      debounceTimer.current = setTimeout(async () => {
        const controller = new AbortController();
        abortControllerRef.current = controller;

        try {
          const params = getExportParams(range, fromDate, toDate);
          const rawData = await projectExportService.exportAllProjects(
            params,
            controller.signal
          );
          const data = filterByDateRange(rawData, range, fromDate, toDate);
          if (!controller.signal.aborted) {
            setFilteredCount(data?.length ?? 0);
          }
        } catch {
          if (!controller.signal.aborted) {
            setFilteredCount(null);
          }
        } finally {
          if (!controller.signal.aborted) {
            setIsFetchingCount(false);
          }
        }
      }, 400);
    },
    []
  );

  const exportToPdf = async (
    range: DateRangeOption,
    fromDate?: Date,
    toDate?: Date
  ) => {
    setIsExportingPdf(true);
    const toastId = toast.loading("Fetching data for PDF export...");

    try {
      const params = getExportParams(range, fromDate, toDate);
      const rawData = await projectExportService.exportAllProjects(params);
      const data = filterByDateRange(rawData, range, fromDate, toDate);

      if (!data || data.length === 0) {
        toast.error("No projects found for the selected date range.", {
          id: toastId,
        });
        setIsExportingPdf(false);
        return;
      }

      toast.loading("Generating PDF document...", { id: toastId });

      const dateRangeText = getRangeText(range, fromDate, toDate);
      const blob = await pdf(
        <ProjectDatabasePDF data={data} dateRangeText={dateRangeText} />
      ).toBlob();

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `Evaluated Projects ${format(new Date(), "yyyy-MM-dd")}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success("PDF exported successfully!", { id: toastId });
    } catch (error: unknown) {
      console.error("PDF Export Error:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Failed to export PDF. Please try again.";
      toast.error(errorMessage, {
        id: toastId,
      });
      throw error;
    } finally {
      setIsExportingPdf(false);
    }
  };

  const exportToExcel = async (
    range: DateRangeOption,
    fromDate?: Date,
    toDate?: Date
  ) => {
    setIsExportingExcel(true);
    const toastId = toast.loading("Fetching data for Excel export...");

    try {
      const params = getExportParams(range, fromDate, toDate);
      const rawData = await projectExportService.exportAllProjects(params);
      const data = filterByDateRange(rawData, range, fromDate, toDate);

      if (!data || data.length === 0) {
        toast.error("No projects found for the selected date range.", {
          id: toastId,
        });
        setIsExportingExcel(false);
        return;
      }

      toast.loading("Generating Excel file...", { id: toastId });

      const dateRangeText = getRangeText(range, fromDate, toDate);
      const rows = buildExcelRows(data, dateRangeText);
      const columns = EXCEL_SCHEMA.map((col) => ({ width: col.width }));

      await writeXlsxFile(rows as never, {
        columns,
        fileName: `Evaluated Projects ${format(new Date(), "yyyy-MM-dd")}.xlsx`,
        fontFamily: "Calibri",
        fontSize: 11,
      });

      toast.success("Excel exported successfully!", { id: toastId });
    } catch (error: unknown) {
      console.error("Excel Export Error:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Failed to export Excel. Please try again.";
      toast.error(errorMessage, { id: toastId });
      throw error;
    } finally {
      setIsExportingExcel(false);
    }
  };

  return {
    exportToPdf,
    exportToExcel,
    isExportingPdf,
    isExportingExcel,
    fetchExportCount,
    filteredCount,
    isFetchingCount,
  };
}
