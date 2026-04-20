"use client";

import React, { useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Leaf,
  Wallet,
  Gauge,
  Calendar,
  Clock,
  Award,
  XCircle,
} from "lucide-react";
import type { ProjectStatus } from "@/types/project-database";
import {
  getSuccessRateColor,
  formatBudget,
  formatDate,
} from "@/utils/project-database/projectDatabaseHelper";

interface ProjectInfoGridProps {
  sector: string;
  budget: number;
  lastUpdated: string;
  successRate: number;
  status: ProjectStatus;
  onStatusChange: (value: ProjectStatus) => void;
  isStatusDisabled: boolean;
  /** When true, this row’s status block is the product-tour highlight target. */
  dataTourAnchor?: boolean;
}

export function ProjectInfoGrid({
  sector,
  budget,
  lastUpdated,
  successRate,
  status,
  onStatusChange,
  isStatusDisabled,
  dataTourAnchor = false,
}: ProjectInfoGridProps) {
  const selectId = useId();

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-5">
      {/* Sector */}
      <div className="flex items-center gap-2">
        <div className="h-8 px-3 bg-purple-100 rounded-full flex items-center justify-center shrink-0">
          <Leaf className="w-4 h-4 text-purple-600" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Sector</p>
          <p className="text-sm font-medium">{sector}</p>
        </div>
      </div>

      {/* Budget */}
      <div className="flex items-center gap-2">
        <div className="h-8 px-3 bg-orange-100 rounded-full flex items-center justify-center shrink-0">
          <Wallet className="w-4 h-4 text-orange-600" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Budget</p>
          <p className="text-sm font-medium">{formatBudget(budget)}</p>
        </div>
      </div>

      {/* Success Rate */}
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

      {/* Last Updated */}
      <div className="flex items-center gap-2">
        <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
          <Calendar className="w-4 h-4 text-blue-600" />
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Last Updated</p>
          <p className="text-sm font-medium">{formatDate(lastUpdated)}</p>
        </div>
      </div>

      {/* Project Status */}
      <div
        {...(dataTourAnchor
          ? { "data-tour": "project-database-row-status" }
          : {})}
      >
        <p className="text-xs text-muted-foreground mb-1">Project Status</p>
        <Select
          value={status ?? "INPROGRESS"}
          onValueChange={(value) => onStatusChange(value as ProjectStatus)}
          disabled={isStatusDisabled}
        >
          <SelectTrigger
            id={selectId}
            className="h-5 text-xs border-0 bg-sky-50 cursor-pointer"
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
  );
}
