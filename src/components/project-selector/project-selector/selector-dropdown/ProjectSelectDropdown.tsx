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
  const { selectedProject, setSelectedProject, projects } = useProject();

  console.log("All projects from context:", projects);
  console.log("Currently selected project:", selectedProject);

  return (
    <div>
      <label className="text-gray-600 text-sm font-medium mb-2 block -mt-8">
        Select Project Proposal to Analyze
      </label>
      <Select
        value={selectedProject?.project_id ?? ""}
        onValueChange={(value) => {
          const project = projects.find((p) => p.project_id === value);
          if (project) {
            setSelectedProject(project);
            console.log("Newly selected project:", project);
          }
        }}
        disabled={isSaving}
      >
        <SelectTrigger className="bg-white w-full shadow-sm border-blue/20">
          <SelectValue placeholder="Choose a project proposal..." />
        </SelectTrigger>
        <SelectContent className="border-blue/20">
          {projects.map((project) => (
            <SelectItem
              key={project.project_id}
              value={project.project_id}
              textValue={project.project_title}
            >
              <div className="flex items-center justify-between w-full">
                <div key="info" className="flex flex-col">
                  <span className="font-medium">{project.project_title}</span>
                  <span className="text-xs text-muted-foreground">
                    {project.proponent.name} • {project.evaluation_date}
                  </span>
                </div>
                <Badge
                  key="badge"
                  variant="outline"
                  className={`ml-2 ${getSuccessRateColor(project.overall_success_score)}`}
                >
                  {project.overall_success_score}%
                </Badge>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
