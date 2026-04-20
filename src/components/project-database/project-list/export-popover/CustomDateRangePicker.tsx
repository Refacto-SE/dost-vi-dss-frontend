import React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";

interface CustomDateRangePickerProps {
  fromDate?: Date;
  toDate?: Date;
  setFromDate: (date?: Date) => void;
  setToDate: (date?: Date) => void;
  activeDatePicker: "from" | "to" | null;
  setActiveDatePicker: (active: "from" | "to" | null) => void;
}

export function CustomDateRangePicker({
  fromDate,
  toDate,
  setFromDate,
  setToDate,
  activeDatePicker,
  setActiveDatePicker,
}: CustomDateRangePickerProps) {
  return (
    <div className="mt-3 space-y-3 relative">
      <div className="flex items-center gap-2">
        <div className="flex-1 space-y-1 relative">
          <label className="text-[12px] font-medium text-slate-600">From</label>
          <button
            onClick={() =>
              setActiveDatePicker(activeDatePicker === "from" ? null : "from")
            }
            className={`w-full h-9 px-2.5 text-[13px] text-left rounded-lg border transition-colors flex items-center justify-between cursor-pointer ${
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
                  setFromDate(date as Date);
                  setActiveDatePicker("to");
                }}
                className="p-3 [&_.rdp-day_data-\[selected-single\=true\]]:bg-blue-600 [&_.rdp-day_data-\[selected-single\=true\]]:text-white w-full"
              />
            </div>
          )}
        </div>

        <div className="flex-1 space-y-1 relative">
          <label className="text-[12px] font-medium text-slate-600">To</label>
          <button
            onClick={() =>
              setActiveDatePicker(activeDatePicker === "to" ? null : "to")
            }
            className={`w-full h-9 px-2.5 text-[13px] text-left rounded-lg border transition-colors flex items-center justify-between cursor-pointer ${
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
                  setToDate(date as Date);
                  setActiveDatePicker(null);
                }}
                disabled={fromDate ? (date) => date < fromDate : undefined}
                className="p-3 [&_.rdp-day_data-\[selected-single\=true\]]:bg-blue-600 [&_.rdp-day_data-\[selected-single\=true\]]:text-white w-full"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
