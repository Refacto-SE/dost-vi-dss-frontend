import React, { useState, useEffect } from "react";
import {
  Download,
  FileText,
  FileSpreadsheet,
  Calendar as CalendarIcon,
  Check,
  X,
  Loader2,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { CustomDateRangePicker } from "./CustomDateRangePicker";

export type DateRangeOption = "all" | "3m" | "6m" | "1y" | "custom";

interface ExportPopoverProps {
  totalProjects: number;
  onExportPdf: (range: DateRangeOption, fromDate?: Date, toDate?: Date) => void;
  onExportExcel: (
    range: DateRangeOption,
    fromDate?: Date,
    toDate?: Date
  ) => void;
  isExportingPdf?: boolean;
  isExportingExcel?: boolean;
  onDateRangeChange?: (
    range: DateRangeOption,
    fromDate?: Date,
    toDate?: Date
  ) => void;
  filteredCount?: number | null;
  isFetchingCount?: boolean;
}

export function ExportPopover({
  totalProjects,
  onExportPdf,
  onExportExcel,
  isExportingPdf,
  isExportingExcel,
  onDateRangeChange,
  filteredCount,
  isFetchingCount,
}: ExportPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState<DateRangeOption>("all");
  const [fromDate, setFromDate] = useState<Date>();
  const [toDate, setToDate] = useState<Date>();
  const [activeDatePicker, setActiveDatePicker] = useState<
    "from" | "to" | null
  >(null);

  useEffect(() => {
    if (!isOpen || !onDateRangeChange) {
      return;
    }
    onDateRangeChange(selectedRange, fromDate, toDate);
  }, [isOpen, selectedRange, fromDate, toDate, onDateRangeChange]);

  const resetState = () => {
    setSelectedRange("all");
    setFromDate(undefined);
    setToDate(undefined);
    setActiveDatePicker(null);
    setIsOpen(false);
  };

  const handleExportPdf = async () => {
    try {
      await Promise.resolve(onExportPdf(selectedRange, fromDate, toDate));
      resetState();
    } catch (error) {
      console.error("PDF Export failed:", error);
    }
  };

  const handleExportExcel = async () => {
    try {
      await Promise.resolve(onExportExcel(selectedRange, fromDate, toDate));
      resetState();
    } catch (error) {
      console.error("Excel Export failed:", error);
    }
  };

  const displayCount =
    filteredCount !== undefined && filteredCount !== null
      ? filteredCount
      : totalProjects;
  const hasProjects = displayCount > 0;
  const isCustomAndIncomplete =
    selectedRange === "custom" && (!fromDate || !toDate);
  const areButtonsDisabled = !hasProjects || isCustomAndIncomplete;

  const rangeOptions: { value: DateRangeOption; label: string }[] = [
    { value: "all", label: "All" },
    { value: "3m", label: "3M" },
    { value: "6m", label: "6M" },
    { value: "1y", label: "1Y" },
    { value: "custom", label: "Custom" },
  ];

  const getRangeText = () => {
    switch (selectedRange) {
      case "all":
        return "all dates";
      case "3m":
        return "last 3 months";
      case "6m":
        return "last 6 months";
      case "1y":
        return "last 1 year";
      case "custom":
        return "custom range";
      default:
        return "";
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="relative min-h-10 cursor-pointer touch-manipulation gap-2 rounded-lg border-slate-200 bg-white px-4 py-2.5 text-primary shadow-sm transition-colors hover:bg-primary/5 hover:text-primary"
          data-tour="project-database-export"
        >
          <Download className="h-4 w-4" />
          Export
          {selectedRange !== "all" && (
            <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-accent"></span>
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        data-project-db-tour="export-popover-panel"
        className="relative min-w-0 w-[min(17.5rem,calc(100vw-2.5rem))] max-w-[min(17.5rem,calc(100vw-2.5rem))] rounded-2xl border border-slate-200/80 bg-white/95 p-0 shadow-xl backdrop-blur-sm sm:w-[min(21.25rem,calc(100vw-2rem))] sm:max-w-[min(21.25rem,calc(100vw-2rem))]"
        align="end"
        side="bottom"
        sideOffset={4}
        collisionPadding={12}
      >
        <div className="flex items-center justify-between p-3 pb-2 sm:p-4">
          <h4 className="text-sm font-semibold tracking-tight text-slate-900 sm:text-[16px]">
            Export Projects
          </h4>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="cursor-pointer rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 sm:p-1"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="mb-2 flex items-center gap-1.5">
            <CalendarIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
            <label className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500 sm:text-[12px] sm:tracking-[0.18em]">
              DATE RANGE
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {rangeOptions.map((option) => {
              const isSelected = selectedRange === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => setSelectedRange(option.value)}
                  className={`flex cursor-pointer items-center justify-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all sm:px-3.5 sm:py-2 sm:text-[13px]
                    ${
                      isSelected
                        ? "border-primary bg-primary text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-600 hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
                    }`}
                >
                  {isSelected && <Check className="h-3 w-3 stroke-3" />}
                  {option.label}
                </button>
              );
            })}
          </div>

          {selectedRange === "custom" && (
            <CustomDateRangePicker
              fromDate={fromDate}
              toDate={toDate}
              setFromDate={setFromDate}
              setToDate={setToDate}
              activeDatePicker={activeDatePicker}
              setActiveDatePicker={setActiveDatePicker}
            />
          )}

          <div className="mt-3 flex min-w-0 items-center gap-2 rounded-xl border border-primary/10 bg-primary/5 px-2.5 py-2.5 sm:mt-4 sm:px-3 sm:py-3">
            {isFetchingCount ? (
              <div className="flex min-w-0 items-center gap-2">
                <Loader2 className="h-4 w-4 shrink-0 animate-spin text-primary" />
                <span className="text-xs text-slate-600 sm:text-[13px]">
                  Counting projects...
                </span>
              </div>
            ) : hasProjects ? (
              <>
                <span className="shrink-0 text-sm font-semibold leading-none text-primary sm:text-base">
                  {displayCount}
                </span>
                <span className="min-w-0 text-xs leading-snug text-slate-600 sm:text-[13px] sm:leading-normal">
                  projects{" "}
                  <span className="text-slate-500">({getRangeText()})</span>
                </span>
              </>
            ) : (
              <span className="text-xs font-medium text-brand-danger sm:text-[13px]">
                0 projects in selected range
              </span>
            )}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Button
              className={`h-10 min-w-0 gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-all cursor-pointer touch-manipulation disabled:cursor-not-allowed sm:px-3 sm:text-[13px] ${
                areButtonsDisabled
                  ? "border-slate-200 bg-primary/8 text-primary/45 opacity-100"
                  : "border-slate-200 bg-primary/10 text-primary shadow-sm hover:bg-primary/15"
              }`}
              onClick={handleExportPdf}
              disabled={areButtonsDisabled || isExportingPdf}
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" />
                  Export PDF
                </>
              )}
            </Button>
            <Button
              className={`h-10 min-w-0 gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-all cursor-pointer touch-manipulation disabled:cursor-not-allowed sm:px-3 sm:text-[13px] ${
                areButtonsDisabled
                  ? "border-slate-200 bg-accent/15 text-brand-warning-foreground/45 opacity-100"
                  : "border-slate-200 bg-accent/20 text-brand-warning-foreground shadow-sm hover:bg-accent/28"
              }`}
              onClick={handleExportExcel}
              disabled={areButtonsDisabled || isExportingExcel}
            >
              {isExportingExcel ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <FileSpreadsheet className="h-4 w-4" />
                  Export Excel
                </>
              )}
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
