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
          className="relative gap-2 cursor-pointer rounded-lg border-slate-200 bg-white px-4 py-2.5 text-[#0033A0] shadow-sm transition-colors hover:bg-[#0033A0]/5 hover:text-[#0033A0]"
          data-tour="project-database-export"
        >
          <Download className="h-4 w-4" />
          <Download className="h-4 w-4" />
          Export
          {selectedRange !== "all" && (
            <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FCD116] opacity-70"></span>
              <span className="relative inline-flex h-3 w-3 rounded-full bg-[#FCD116]"></span>
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        data-project-db-tour="export-popover-panel"
        className="relative w-[340px] rounded-2xl border border-slate-200/80 bg-white/95 p-0 shadow-xl backdrop-blur-sm"
        className="relative w-[340px] rounded-2xl border border-slate-200/80 bg-white/95 p-0 shadow-xl backdrop-blur-sm"
        align="end"
        side="bottom"
        sideOffset={4}
        collisionPadding={12}
      >
        <div className="flex items-center justify-between p-4 pb-2">
          <h4 className="text-[16px] font-semibold tracking-tight text-slate-900">
          <h4 className="text-[16px] font-semibold tracking-tight text-slate-900">
            Export Projects
          </h4>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="cursor-pointer rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            className="cursor-pointer rounded-full p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-4 pb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <CalendarIcon className="h-3.5 w-3.5 text-[#0033A0]" />
            <label className="text-[12px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              DATE RANGE
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
          <div className="flex flex-wrap gap-2">
            {rangeOptions.map((option) => {
              const isSelected = selectedRange === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => setSelectedRange(option.value)}
                  className={`flex items-center justify-center gap-1 rounded-lg border px-3.5 py-2 text-[13px] font-medium transition-all cursor-pointer
                  className={`flex items-center justify-center gap-1 rounded-lg border px-3.5 py-2 text-[13px] font-medium transition-all cursor-pointer
                    ${
                      isSelected
                        ? "border-[#0033A0] bg-[#0033A0] text-white shadow-sm"
                        : "border-slate-200 bg-white text-slate-600 hover:border-[#0033A0]/20 hover:bg-[#0033A0]/5 hover:text-[#0033A0]"
                    }`}
                >
                  {isSelected && <Check className="h-3 w-3 stroke-3" />}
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

          <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#0033A0]/10 bg-[#0033A0]/5 px-3 py-3">
            {isFetchingCount ? (
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin text-[#0033A0]" />
                <span className="text-[13px] text-slate-600">
                  Counting projects...
                </span>
              </div>
            ) : hasProjects ? (
              <>
                <span className="text-base font-semibold leading-none text-[#0033A0]">
                  {displayCount}
                </span>
                <span className="min-w-0 text-xs leading-snug text-slate-600 sm:text-[13px] sm:leading-normal">
                  projects{" "}
                  <span className="text-slate-500">({getRangeText()})</span>
                </span>
              </>
            ) : (
              <span className="text-[13px] font-medium text-[#D11A2A]">
                0 projects in selected range
              </span>
            )}
          </div>

          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <Button
              className={`h-10 gap-1.5 rounded-lg border px-3 text-[13px] font-semibold transition-all cursor-pointer disabled:cursor-not-allowed ${
              className={`h-10 gap-1.5 rounded-lg border px-3 text-[13px] font-semibold transition-all cursor-pointer disabled:cursor-not-allowed ${
                areButtonsDisabled
                  ? "border-slate-200 bg-[#0033A0]/8 text-[#0033A0]/45 opacity-100"
                  : "border-slate-200 bg-[#0033A0]/10 text-[#0033A0] shadow-sm hover:bg-[#0033A0]/15"
              }`}
              onClick={handleExportPdf}
              disabled={areButtonsDisabled || isExportingPdf}
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" />
                  <FileText className="h-4 w-4" />
                  Export PDF
                </>
              )}
            </Button>
            <Button
              className={`h-10 gap-1.5 rounded-lg border px-3 text-[13px] font-semibold transition-all cursor-pointer disabled:cursor-not-allowed ${
              className={`h-10 gap-1.5 rounded-lg border px-3 text-[13px] font-semibold transition-all cursor-pointer disabled:cursor-not-allowed ${
                areButtonsDisabled
                  ? "border-slate-200 bg-[#FCD116]/15 text-[#8A6A00]/45 opacity-100"
                  : "border-slate-200 bg-[#FCD116]/20 text-[#8A6A00] shadow-sm hover:bg-[#FCD116]/28"
              }`}
              onClick={handleExportExcel}
              disabled={areButtonsDisabled || isExportingExcel}
            >
              {isExportingExcel ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <FileSpreadsheet className="h-4 w-4" />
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
