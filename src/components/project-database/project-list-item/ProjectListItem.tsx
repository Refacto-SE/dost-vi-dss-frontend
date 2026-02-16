"use client";

import React, { useId, useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Eye,
  Clock,
  Award,
  XCircle,
  Leaf,
  Wallet,
  Gauge,
  Calendar,
  MoreVertical,
  Download,
  Trash2,
} from "lucide-react";
import type {
  ProjectListItem as ProjectListItemType,
  ProjectStatus,
} from "@/types/project-database";
import { StatusBadge } from "@/components/project-database/project-status/StatusBadges";
import {
  getSuccessRateColor,
  formatBudget,
  formatDate,
} from "@/utils/project-database/projectDatabaseHelper";
import { useProjectSelection } from "@/stores";
import { ConfirmationDialog } from "@/components/ui/confirmation-dialog";

interface ProjectListItemProps {
  project: ProjectListItemType;
  onClassificationSelect: (
    projectId: string,
    projectTitle: string,
    newClassification: ProjectStatus
  ) => void;
  onNavigate: (page: string) => void;
}

export function ProjectListItemComponent({
  project,
  onClassificationSelect,
  onNavigate,
}: ProjectListItemProps) {
  const { setSelectedProjectId } = useProjectSelection();
  const selectId = useId();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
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

  const successRate =
    typeof project.overall_success_rate === "number"
      ? project.overall_success_rate
      : 0;
  const budget = formatBudget(project.budget);
  const lastUpdated = formatDate(project.last_updated);

  const handleViewDetails = () => {
    setSelectedProjectId(project.id);
    onNavigate("prediction");
  };

  const handleConfirmDelete = async () => {
    setIsDeleting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log("Delete confirmed for project ID:", project.id);
    setIsDeleting(false);
    setIsDeleteDialogOpen(false);
  };

  return (
    <div className="border rounded-xl p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="mb-4">
            <div className="flex items-center gap-2 mb-1">
              <h3
                className="font-semibold text-lg truncate flex-1"
                title={project.project_title}
              >
                {project.project_title}
              </h3>
              <StatusBadge
                status={""}
                successRate={project.overall_success_rate ?? 0}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {project.proponent?.name ?? ""}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-5">
            <div className="flex items-center gap-2">
              <div className="h-8 px-3 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Sector</p>
                <p className="text-sm font-medium">{project.sector}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 px-3 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
                <Wallet className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Budget</p>
                <p className="text-sm font-medium">{budget}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                <Gauge className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Success Rate</p>
                <p
                  className={`text-sm font-bold ${getSuccessRateColor(successRate)}`}
                >
                  {successRate}%
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Last Updated</p>
                <p className="text-sm font-medium">{lastUpdated}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                Project Status
              </p>
              <Select
                value={project.status ?? "INPROGRESS"}
                onValueChange={(value) =>
                  onClassificationSelect(
                    project.id,
                    project.project_title ?? "",
                    value as ProjectStatus
                  )
                }
                disabled={(project.status ?? "INPROGRESS") !== "INPROGRESS"}
              >
                <SelectTrigger
                  id={selectId}
                  className="h-5 text-xs border-0 bg-sky-50"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="INPROGRESS">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-blue-700" />
                      <span>In Progress</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="GRADUATED">
                    <div className="flex items-center gap-2">
                      <Award className="w-3 h-3 text-green-700" />
                      <span>Graduated</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="TERMINATED">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-3 h-3 text-[#CE1126]" />
                      <span>Terminated</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="WITHDRAWN">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-3 h-3 text-orange-700" />
                      <span>Withdrawn</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        <div className="flex gap-2 items-center">
          <Button
            size="sm"
            onClick={handleViewDetails}
            className="bg-blue-500 text-white hover:bg-blue-300"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>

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
                      // Add export logic here
                    }}
                  >
                    <Download className="w-4 h-4 mr-2 text-slate-400 group-hover:text-blue-600" />
                    Export
                  </button>
                  <button
                    className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors group text-left"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setIsDeleteDialogOpen(true);
                    }}
                  >
                    <Trash2 className="w-4 h-4 mr-2 text-red-400 group-hover:text-red-600" />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmationDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        title="Delete Project"
        description="Are you sure you want to delete this project?"
        onConfirm={handleConfirmDelete}
        isLoading={isDeleting}
      />
    </div>
  );
}
