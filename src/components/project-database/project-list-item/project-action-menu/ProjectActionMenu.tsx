"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { MoreVertical, Download, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";

interface ProjectActionMenuProps {
  onExport: () => void;
  onDelete: () => void;
  isExporting: boolean;
}

export function ProjectActionMenu({
  onExport,
  onDelete,
  isExporting = false,
}: ProjectActionMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon"
          variant="ghost"
          className="h-8 w-8 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
          aria-label="Project actions menu"
        >
          <MoreVertical className="w-4 h-4 text-slate-600" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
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
