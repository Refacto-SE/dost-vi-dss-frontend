"use client";

import React, { useRef, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MoreVertical, Download, Trash2 } from "lucide-react";

interface ProjectActionMenuProps {
  onExport: () => void;
  onDelete: () => void;
}

export function ProjectActionMenu({
  onExport,
  onDelete,
}: ProjectActionMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <Button
        size="icon"
        variant="ghost"
        className="h-8 w-8 bg-slate-100 hover:bg-slate-200 rounded-lg"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <MoreVertical className="w-4 h-4 text-slate-600" />
      </Button>

      {isMenuOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border p-1 z-10 animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-1">
            <button
              className="flex items-center w-full px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-blue-600 rounded-md transition-colors group text-left"
              onClick={() => {
                setIsMenuOpen(false);
                onExport();
              }}
            >
              <Download className="w-4 h-4 mr-2 text-slate-400 group-hover:text-blue-600" />
              Export
            </button>
            <button
              className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors group text-left"
              onClick={() => {
                setIsMenuOpen(false);
                onDelete();
              }}
            >
              <Trash2 className="w-4 h-4 mr-2 text-red-400 group-hover:text-red-600" />
              Delete
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
