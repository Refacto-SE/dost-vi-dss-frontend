import React, { useState, useEffect, useMemo } from "react";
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
import { cn } from "@/lib/utils";
import { useProjectDatabaseTourActiveStep } from "@/components/project-database/project-database-tour";
import { PROJECT_DATABASE_TOUR_STEP_EXPORT_ALL } from "@/constant/project-database";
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
  const activeTourStepId = useProjectDatabaseTourActiveStep();
  const tourLocksOpen = useMemo(
    () => activeTourStepId === PROJECT_DATABASE_TOUR_STEP_EXPORT_ALL,
    [activeTourStepId]
  );
  const [isOpen, setIsOpen] = useState(false);
  const popoverOpen = tourLocksOpen || isOpen;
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
    <Popover
      open={popoverOpen}
      onOpenChange={(next) => {
        if (tourLocksOpen && !next) return;
        setIsOpen(next);
      }}
    >
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="gap-2 relative border-slate-200 text-blue-600 cursor-pointer hover:bg-slate-50 hover:text-blue-700"
          data-tour="project-database-export"
        >
          <Download className="w-4 h-4" />
          Export
          {selectedRange !== "all" && (
            <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        data-project-db-tour="export-popover-panel"
        className={cn(
          "relative w-[320px] p-0 rounded-xl shadow-lg border-slate-200",
          tourLocksOpen && "z-130"
        )}
        align="end"
        side={tourLocksOpen ? "top" : "bottom"}
        sideOffset={tourLocksOpen ? 8 : 4}
        avoidCollisions={!tourLocksOpen}
      >
        <div className="flex items-center justify-between p-4 pb-2">
          <h4 className="font-bold text-[16px] text-slate-900 tracking-tight">
            Export Projects
          </h4>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-4 pb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <CalendarIcon className="w-3.5 h-3.5 text-slate-500" />
            <label className="text-[12px] font-semibold text-slate-500 uppercase tracking-widest">
              DATE RANGE
            </label>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {rangeOptions.map((option) => {
              const isSelected = selectedRange === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => setSelectedRange(option.value)}
                  className={`flex items-center justify-center gap-1 px-3 py-1.5 text-[13px] font-medium rounded-full transition-all border cursor-pointer
                    ${
                      isSelected
                        ? "bg-blue-600 text-white border-blue-600 shadow-sm"
                        : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50 hover:border-slate-300"
                    }`}
                >
                  {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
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

          <div className="mt-4 p-3 bg-green-50/70 border border-green-200/60 rounded-xl flex items-center gap-2">
            {isFetchingCount ? (
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
                <span className="text-[13px] text-slate-500">
                  Counting projects...
                </span>
              </div>
            ) : hasProjects ? (
              <>
                <span className="text-blue-900 font-bold text-base leading-none">
                  {displayCount}
                </span>
                <span className="text-[13px] text-slate-600">
                  projects{" "}
                  <span className="text-slate-500">({getRangeText()})</span>
                </span>
              </>
            ) : (
              <span className="text-destructive font-medium text-[13px]">
                0 projects in selected range
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 mt-3">
            <Button
              className={`gap-1.5 h-10 text-[13px] font-semibold rounded-xl transition-all border cursor-pointer ${
                areButtonsDisabled
                  ? "border-red-200 bg-white text-red-300 cursor-not-allowed"
                  : "border-red-200 bg-white text-red-600 hover:bg-red-50 hover:text-red-700 shadow-sm"
              }`}
              onClick={handleExportPdf}
              disabled={areButtonsDisabled || isExportingPdf}
            >
              {isExportingPdf ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4" />
                  Export PDF
                </>
              )}
            </Button>
            <Button
              className={`gap-1.5 h-10 text-[13px] font-semibold rounded-xl transition-all border cursor-pointer ${
                areButtonsDisabled
                  ? "border-green-200 bg-white text-green-300 cursor-not-allowed"
                  : "border-green-200 bg-white text-green-600 hover:bg-green-50 hover:text-green-700 shadow-sm"
              }`}
              onClick={handleExportExcel}
              disabled={areButtonsDisabled || isExportingExcel}
            >
              {isExportingExcel ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                <>
                  <FileSpreadsheet className="w-4 h-4" />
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
