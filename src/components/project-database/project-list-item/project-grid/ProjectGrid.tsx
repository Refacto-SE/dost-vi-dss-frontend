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
  formatTime,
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
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
      {/* Sector */}
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-100">
          <Leaf className="h-4 w-4 text-purple-600" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Sector</p>
          <p className="wrap-break-word text-sm font-medium">{sector}</p>
        </div>
      </div>

      {/* Budget */}
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-100">
          <Wallet className="h-4 w-4 text-orange-600" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Amount Requested</p>
          <p className="wrap-break-word text-sm font-medium tabular-nums">
            {formatBudget(budget)}
          </p>
        </div>
      </div>

      {/* Success Rate */}
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100">
          <Gauge className="h-4 w-4 text-green-600" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Success Rate</p>
          <p
            className={`text-sm font-bold ${getSuccessRateColor(successRate)}`}
          >
            {successRate}%
          </p>
        </div>
      </div>

      {/* Last Updated */}
      <div className="flex min-w-0 items-center gap-2">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100">
          <Calendar className="h-4 w-4 text-blue-600" />
        </div>
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Last Updated</p>
          <p className="wrap-break-word text-sm font-medium">
            {formatDate(lastUpdated)}
          </p>
          <p className="wrap-break-word text-xs">{formatTime(lastUpdated)}</p>
        </div>
      </div>

      {/* Project Status */}
      <div
        className="sm:col-span-2 lg:col-span-1"
        {...(dataTourAnchor
          ? { "data-tour": "project-database-row-status" }
          : {})}
      >
        <p className="mb-1 text-xs text-muted-foreground">Project Status</p>
        <Select
          value={status ?? "INPROGRESS"}
          onValueChange={(value) => onStatusChange(value as ProjectStatus)}
          disabled={isStatusDisabled}
        >
          <SelectTrigger
            id={selectId}
            className="h-10 min-h-10 w-full touch-manipulation cursor-pointer border-0 bg-sky-50 text-xs lg:h-8 lg:min-h-8"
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
                <XCircle className="h-3 w-3 text-destructive" />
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
