"use client";

import { Menu, PanelsLeftBottom, CircleHelp } from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import Link from "next/link";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function Header() {
  const { state, toggleSidebar, isMobile } = useSidebar();

  return (
    <header className="w-full flex items-center px-4 py-2 bg-white min-w-0 justify-between">
      <div className="flex items-center gap-3 min-w-0 flex-1 overflow-hidden">
        <button
          className="p-2 rounded-full hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer shrink-0"
          aria-label={
            isMobile
              ? "Open navigation menu"
              : state === "expanded"
                ? "Collapse sidebar"
                : "Expand sidebar"
          }
          onClick={toggleSidebar}
        >
          {isMobile ? (
            <Menu className="h-6 w-6 text-blue-700" />
          ) : (
            <PanelsLeftBottom
              className={`h-6 w-6 text-blue-700 transition-transform duration-200 ${state === "collapsed" ? "rotate-0" : "rotate-180"}`}
            />
          )}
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

      <div className="flex items-center gap-3 shrink-0 ml-4">
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="/user-manual"
                className="p-2 rounded-full hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer text-gray-500 hover:text-blue-700 transition-colors"
                aria-label="User Manual"
              >
                <CircleHelp className="h-6 w-6" />
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs">User Manual</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </header>
  );
}
