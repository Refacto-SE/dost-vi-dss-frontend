import React from "react";
import { Button } from "../../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";
import { Eye, Clock, Award, XCircle } from "lucide-react";
import { Project, ProjectClassification } from "@/types/project-database";
import { StatusBadge } from "../project-status/StatusBadges";
import { getSuccessRateColor } from "@/utils/project-database";

interface ProjectListItemProps {
  project: Project;
  onClassificationSelect: (
    projectId: number,
    projectTitle: string,
    newClassification: ProjectClassification
  ) => void;
  onNavigate: (page: string) => void;
}

export function ProjectListItem({
  project,
  onClassificationSelect,
  onNavigate,
}: ProjectListItemProps) {
  return (
    <div className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow bg-white">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-lg">{project.title}</h3>
              <p className="text-sm text-muted-foreground">{project.company}</p>
            </div>
            <div className="flex gap-2">
              <StatusBadge
                status={project.status}
                successRate={project.successRate}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-3">
            <div>
              <p className="text-xs text-muted-foreground">Sector</p>
              <p className="text-sm font-medium">{project.sector}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Budget</p>
              <p className="text-sm font-medium">{project.budget}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Success Rate</p>
              <p
                className={`text-sm font-bold ${getSuccessRateColor(project.successRate)}`}
              >
                {project.successRate}%
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Last Updated</p>
              <p className="text-sm font-medium">{project.lastUpdated}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                Project Status
              </p>
              <Select
                value={project.classification}
                onValueChange={(value) =>
                  onClassificationSelect(
                    project.id,
                    project.title,
                    value as ProjectClassification
                  )
                }
                disabled={project.classification !== "ongoing"}
              >
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ongoing">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-blue-700" />
                      <span>Ongoing</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="graduated">
                    <div className="flex items-center gap-2">
                      <Award className="w-3 h-3 text-green-700" />
                      <span>Graduated</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="terminated">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-3 h-3 text-[#CE1126]" />
                      <span>Terminated</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="withdrawn">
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
            variant="outline"
            size="sm"
            onClick={() => onNavigate("prediction")}
            className="border-[#0033A0] text-[#0033A0] hover:bg-[#0033A0]/10"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}
