"use client";

import { PanelsLeftBottom } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";

export default function Header() {
  const { state, toggleSidebar } = useSidebar();

  return (
    <header className="w-full flex items-center px-4 py-2 bg-white min-w-0">
      <div className="flex items-center gap-3 min-w-0 flex-1 overflow-hidden">
        <button
          className="p-2 rounded-full hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer shrink-0"
          aria-label={
            state === "expanded" ? "Collapse sidebar" : "Expand sidebar"
          }
          onClick={toggleSidebar}
        >
          <PanelsLeftBottom
            className={`h-6 w-6 text-blue-700 transition-transform ${state === "collapsed" ? "rotate-0" : "rotate-180"}`}
          />
        </button>
        <div className="flex flex-col gap-0 min-w-0 overflow-hidden">
          <span className="text-xl font-semibold text-gray-800 truncate">
            DOST VI Decision Support System
          </span>
          <span className="mt-1 text-xs text-gray-500 truncate">
            SETUP Program Evaluation Platform
          </span>
        </div>
      </div>
    </header>
  );
}
