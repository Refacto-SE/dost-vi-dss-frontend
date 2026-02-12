"use client";

import React, { useId } from "react";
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

  return (
    <div className="border rounded-xl p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="mb-2">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-lg">{project.project_title}</h3>
              <StatusBadge
                status={""}
                successRate={project.overall_success_rate ?? 0}
              />
            </div>
            <p className="text-sm text-muted-foreground">
              {project.proponent?.name ?? ""}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-3">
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
        <div className="flex flex-col gap-2">
          <Button
            size="sm"
            onClick={handleViewDetails}
            className="bg-blue-500 text-white hover:bg-blue-300"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}
