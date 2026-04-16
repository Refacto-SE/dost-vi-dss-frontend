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
    <div className="mt-3 space-y-3 overflow-visible">
      <div className="flex items-start gap-2">
        <div className="relative flex-1 space-y-1">
    <div className="mt-3 space-y-3 overflow-visible">
      <div className="flex items-start gap-2">
        <div className="relative flex-1 space-y-1">
          <label className="text-[12px] font-medium text-slate-600">From</label>
          <button
            type="button"
            type="button"
            onClick={() =>
              setActiveDatePicker(activeDatePicker === "from" ? null : "from")
            }
            className={`w-full h-9 px-2.5 text-[13px] text-left rounded-lg border transition-colors flex items-center justify-between cursor-pointer ${
              activeDatePicker === "from"
                ? "border-[#0033A0] ring-2 ring-[#0033A0]/15 text-[#0033A0] bg-white"
                : "border-slate-200 text-slate-700 bg-white hover:border-[#0033A0]/25"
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
            <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-[250px] rounded-xl border border-slate-200 bg-white p-3 shadow-lg animate-in fade-in zoom-in-95">
            <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-[250px] rounded-xl border border-slate-200 bg-white p-3 shadow-lg animate-in fade-in zoom-in-95">
              <Calendar
                mode="single"
                selected={fromDate}
                onSelect={(date) => {
                  setFromDate(date as Date);
                  setActiveDatePicker("to");
                }}
                className="w-full p-0 [&_.rdp-day_data-\[selected-single\=true\]]:bg-[#0033A0] [&_.rdp-day_data-\[selected-single\=true\]]:text-white"
              />
            </div>
          )}
        </div>

        <div className="relative flex-1 space-y-1">
        <div className="relative flex-1 space-y-1">
          <label className="text-[12px] font-medium text-slate-600">To</label>
          <button
            type="button"
            type="button"
            onClick={() =>
              setActiveDatePicker(activeDatePicker === "to" ? null : "to")
            }
            className={`w-full h-9 px-2.5 text-[13px] text-left rounded-lg border transition-colors flex items-center justify-between cursor-pointer ${
              activeDatePicker === "to"
                ? "border-[#0033A0] ring-2 ring-[#0033A0]/15 text-[#0033A0] bg-white"
                : "border-slate-200 text-slate-700 bg-white hover:border-[#0033A0]/25"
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
            <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-[280px] rounded-xl border border-slate-200 bg-white p-3 shadow-lg animate-in fade-in zoom-in-95">
            <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-[280px] rounded-xl border border-slate-200 bg-white p-3 shadow-lg animate-in fade-in zoom-in-95">
              <Calendar
                mode="single"
                selected={toDate}
                onSelect={(date) => {
                  setToDate(date as Date);
                  setActiveDatePicker(null);
                }}
                disabled={fromDate ? (date) => date < fromDate : undefined}
                className="w-full p-0 [&_.rdp-day_data-\[selected-single\=true\]]:bg-[#0033A0] [&_.rdp-day_data-\[selected-single\=true\]]:text-white"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
