import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  Badge,
} from "@/components/ui";
import { ProjectProposal } from "@/components/ai-prediction/ProjectContext";

interface SelectorDropDownProps {
  selectedProject: ProjectProposal;
  analyzedProjects: ProjectProposal[];
  setSelectedProject: (project: ProjectProposal) => void;
  getSuccessRateColor: (rate: number) => string;
}

export function SelectorDropDown({
  selectedProject,
  analyzedProjects,
  setSelectedProject,
  getSuccessRateColor,
}: SelectorDropDownProps) {
  return (
    <div>
      <label className="text-sm font-medium text-muted-foreground mb-2 block">
        Select Project Proposal to Analyze
      </label>
      <Select
        value={selectedProject.id}
        onValueChange={(value) => {
          const project = analyzedProjects.find((p) => p.id === value);
          if (project) setSelectedProject(project);
        }}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Choose a project proposal..." />
        </SelectTrigger>
        <SelectContent>
          {analyzedProjects.map((project) => (
            <SelectItem key={project.id} value={project.id}>
              <div className="flex items-center justify-between w-full">
                <div className="flex flex-col">
                  <span className="font-medium">{project.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {project.proponent} • {project.submissionDate}
                  </span>
                </div>
                <Badge
                  variant="static"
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
