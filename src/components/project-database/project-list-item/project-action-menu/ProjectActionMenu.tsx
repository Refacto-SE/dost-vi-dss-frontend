"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { MoreVertical, Download, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useProjectDatabaseTourActiveStep } from "@/components/project-database/project-database-tour";
import { PROJECT_DATABASE_TOUR_STEP_ROW_ACTIONS } from "@/constant/project-database";

interface ProjectActionMenuProps {
  onExport: () => void;
  onDelete: () => void;
  isExporting: boolean;
  // When true, the trigger is the product-tour target for row actions.
  dataTourAnchor?: boolean;
}

export function ProjectActionMenu({
  onExport,
  onDelete,
  isExporting = false,
  dataTourAnchor = false,
}: ProjectActionMenuProps) {
  const activeTourStepId = useProjectDatabaseTourActiveStep();
  const tourLocksOpen = useMemo(
    () =>
      dataTourAnchor &&
      activeTourStepId === PROJECT_DATABASE_TOUR_STEP_ROW_ACTIONS,
    [dataTourAnchor, activeTourStepId]
  );

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!tourLocksOpen) {
      let cancelled = false;
      // Use queueMicrotask to ensure the menu is closed after the tour locks are released.
      queueMicrotask(() => {
        if (!cancelled) {
          setMenuOpen(false);
        }
      });
      return () => {
        cancelled = true;
      };
    }
  }, [tourLocksOpen]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (tourLocksOpen) return;
    setMenuOpen(nextOpen);
  };

  return (
    <DropdownMenu
      open={tourLocksOpen || menuOpen}
      onOpenChange={handleOpenChange}
    >
      <DropdownMenuTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className="h-10 w-10 shrink-0 touch-manipulation cursor-pointer rounded-lg bg-slate-100 hover:bg-slate-200 lg:h-8 lg:w-8"
          aria-label="Project actions menu"
          {...(dataTourAnchor
            ? { "data-tour": "project-database-row-actions" }
            : {})}
        >
          <MoreVertical className="w-4 h-4 text-slate-600" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className={cn(tourLocksOpen && "z-130")}>
        <DropdownMenuItem
          onClick={(e) => {
            if (isExporting) {
              e.preventDefault();
              return;
            }
            onExport();
          }}
          className={`cursor-pointer ${isExporting ? "opacity-50 cursor-not-allowed" : ""}`}
          disabled={isExporting}
        >
          <Download className="w-4 h-4 mr-2 text-slate-400" />
          {isExporting ? "Exporting..." : "Export Project"}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onDelete} className="cursor-pointer">
          <Trash2 className="w-4 h-4 mr-2 text-red-400" />
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
