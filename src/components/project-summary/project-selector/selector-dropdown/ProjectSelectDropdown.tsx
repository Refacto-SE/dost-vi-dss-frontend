import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { Badge } from "../../../ui/badge";
import { useProject } from "../../project-context/ProjectContext";

interface ProjectSelectDropdownProps {
  isSaving: boolean;
}

export function ProjectSelectDropdown({
  isSaving,
}: ProjectSelectDropdownProps) {
  const { selectedProject, setSelectedProject, getAnalyzedProjects } =
    useProject();
  const analyzedProjects = getAnalyzedProjects();

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 80) return "bg-green-100 text-green-700 border-green-200";
    if (rate >= 60) return "bg-yellow-100 text-yellow-700 border-yellow-200";
    if (rate >= 40) return "bg-orange-100 text-orange-700 border-orange-200";
    return "bg-red-100 text-red-700 border-red-200";
  };

  return (
    <div>
      <label className=" text-gray-600 text-sm font-medium mb-2 block -mt-8">
        Select Project Proposal to Analyze
      </label>
      <Select
        value={selectedProject.id}
        onValueChange={(value) => {
          const project = analyzedProjects.find((p) => p.id === value);
          if (project) setSelectedProject(project);
        }}
        disabled={isSaving}
      >
        <SelectTrigger className="bg-white w-full shadow-sm border-[#0033A0]/20">
          <SelectValue placeholder="Choose a project proposal..." />
        </SelectTrigger>
        <SelectContent className=" border-[#0033A0]/20">
          {analyzedProjects.map((project) => (
            <SelectItem
              key={project.id}
              value={project.id}
              className="focus:bg-white focus:text-blue-800"
            >
              <div className=" flex items-center justify-between w-full">
                <div className="flex flex-col">
                  <span className="font-medium">{project.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {project.proponent} • {project.submissionDate}
                  </span>
                </div>
                <Badge
                  variant="outline"
                  className={`ml-2 ${getSuccessRateColor(project.successRate)}`}
                >
                  {project.successRate}%
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
