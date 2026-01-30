import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useProject } from "@/components/project-selector/project-context/ProjectContext";
import { getSuccessRateColor } from "@/utils/prediction";

interface ProjectSelectDropdownProps {
  isSaving: boolean;
}

export function ProjectSelectDropdown({
  isSaving,
}: ProjectSelectDropdownProps) {
  const { projects, selectedProject, setSelectedProject } = useProject();

  return (
    <div>
      <label className=" text-gray-600 text-sm font-medium mb-2 block -mt-8">
        Select Project Proposal to Analyze
      </label>
      <Select
        value={selectedProject?.project_id}
        onValueChange={(value) => {
          const project = projects.find((p) => p.project_id === value);
          if (project) setSelectedProject(project);
        }}
        disabled={isSaving}
      >
        <SelectTrigger className="w-full bg-white shadow-sm border border-blue/20 rounded-md">
          <SelectValue placeholder="Select a project" />
        </SelectTrigger>
        <SelectContent>
          {projects.map((project) => (
            <SelectItem key={project.project_id} value={project.project_id}>
              {project.project_title}

              <div className=" flex items-center justify-between w-full">
                <div className="flex flex-col">
                  <span className="font-medium">{project.project_title}</span>
                  <span className="text-xs text-muted-foreground">
                    {project.proponent.name} • {project.evaluation_date}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className={`ml-2 ${getSuccessRateColor(project.predicted_success_rate)}`}
                >
                  {project.predicted_success_rate}%
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
