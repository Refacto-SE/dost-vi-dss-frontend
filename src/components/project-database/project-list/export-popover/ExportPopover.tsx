import React, { useState } from "react";
import {
  Download,
  FileText,
  FileSpreadsheet,
  Calendar as CalendarIcon,
  Check,
  X,
} from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";

export type DateRangeOption = "all" | "3m" | "6m" | "1y" | "custom";

interface ExportPopoverProps {
  totalProjects: number;
  onExportPdf: (range: DateRangeOption) => void;
  onExportExcel: (range: DateRangeOption) => void;
  isExportingPdf?: boolean;
  isExportingExcel?: boolean;
}

export function ExportPopover({
  totalProjects,
  onExportPdf,
  onExportExcel,
  isExportingPdf,
  isExportingExcel,
}: ExportPopoverProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedRange, setSelectedRange] = useState<DateRangeOption>("all");
  const [fromDate, setFromDate] = useState<Date>();
  const [toDate, setToDate] = useState<Date>();
  const [activeDatePicker, setActiveDatePicker] = useState<
    "from" | "to" | null
  >(null);

  const handleExportPdf = () => {
    onExportPdf(selectedRange);
    setIsOpen(false);
  };

  const handleExportExcel = () => {
    onExportExcel(selectedRange);
    setIsOpen(false);
  };

  const hasProjects = totalProjects > 0;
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
          variant="outline"
          className="gap-2 relative border-slate-200 text-blue-600 cursor-pointer hover:bg-slate-50 hover:text-blue-700"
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
        className="w-[320px] p-0 rounded-xl shadow-lg border-slate-200"
        align="end"
      >
        <div className="flex items-center justify-between p-4 pb-2">
          <h4 className="font-bold text-[16px] text-slate-900 tracking-tight">
            Export Projects
          </h4>
          <button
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
            <div className="mt-3 space-y-3 relative">
              <div className="flex items-center gap-2">
                <div className="flex-1 space-y-1 relative">
                  <label className="text-[12px] font-medium text-slate-600">
                    From
                  </label>
                  <button
                    onClick={() =>
                      setActiveDatePicker(
                        activeDatePicker === "from" ? null : "from"
                      )
                    }
                    className={`w-full h-9 px-2.5 text-[13px] text-left rounded-lg border transition-colors flex items-center justify-between cursor-pointer
                      ${
                        activeDatePicker === "from"
                          ? "border-blue-500 ring-2 ring-blue-500/20 text-blue-700 bg-white"
                          : "border-slate-200 text-slate-700 bg-white hover:border-slate-300"
                      }`}
                  >
                    {fromDate ? (
                      format(fromDate, "dd/MM/yyyy")
                    ) : (
                      <span className="text-slate-400">dd/mm/yyyy</span>
                    )}
                    <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  {activeDatePicker === "from" && (
                    <div className="absolute top-[calc(100%+8px)] left-0 z-50 bg-white border border-slate-200 rounded-xl shadow-lg p-3 origin-top-left animate-in fade-in zoom-in-95 w-[250px]">
                      <Calendar
                        mode="single"
                        selected={fromDate}
                        onSelect={(date) => {
                          setFromDate(date);
                          setActiveDatePicker("to");
                        }}
                        className="p-3 [&_.rdp-day_data-\[selected-single\=true\]]:bg-blue-600 [&_.rdp-day_data-\[selected-single\=true\]]:text-white w-full"
                      />
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-1 relative">
                  <label className="text-[12px] font-medium text-slate-600">
                    To
                  </label>
                  <button
                    onClick={() =>
                      setActiveDatePicker(
                        activeDatePicker === "to" ? null : "to"
                      )
                    }
                    className={`w-full h-9 px-2.5 text-[13px] text-left rounded-lg border transition-colors flex items-center justify-between cursor-pointer
                      ${
                        activeDatePicker === "to"
                          ? "border-blue-500 ring-2 ring-blue-500/20 text-blue-700 bg-white"
                          : "border-slate-200 text-slate-700 bg-white hover:border-slate-300"
                      }`}
                  >
                    {toDate ? (
                      format(toDate, "dd/MM/yyyy")
                    ) : (
                      <span className="text-slate-400">dd/mm/yyyy</span>
                    )}
                    <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                  {activeDatePicker === "to" && (
                    <div className="absolute top-[calc(100%+8px)] right-0 z-50 bg-white border border-slate-200 rounded-xl shadow-lg p-3 origin-top-right animate-in fade-in zoom-in-95 w-[280px]">
                      <Calendar
                        mode="single"
                        selected={toDate}
                        onSelect={(date) => {
                          setToDate(date);
                          setActiveDatePicker(null);
                        }}
                        disabled={
                          fromDate ? (date) => date < fromDate : undefined
                        }
                        className="p-3 [&_.rdp-day_data-\[selected-single\=true\]]:bg-blue-600 [&_.rdp-day_data-\[selected-single\=true\]]:text-white w-full"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 p-3 bg-green-50/70 border border-green-200/60 rounded-xl flex items-center gap-2">
            {hasProjects ? (
              <>
                <span className="text-blue-900 font-bold text-base leading-none">
                  {totalProjects}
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
              <FileText className="w-4 h-4" />
              Export PDF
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
              <FileSpreadsheet className="w-4 h-4" />
              Export Excel
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
