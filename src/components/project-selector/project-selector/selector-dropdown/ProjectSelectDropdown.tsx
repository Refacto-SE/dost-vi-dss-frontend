import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { getSuccessRateColor } from "@/utils/prediction";
import { useProjectSelection } from "@/stores";
import { NoProjectsInDropdown } from "@/components/empty-states";
import { ProjectMinimal } from "@/types/evaluation";

interface ProjectSelectDropdownProps {
  projects: ProjectMinimal[];
  isLoadingProjects: boolean;
}

export function ProjectSelectDropdown({
  projects,
  isLoadingProjects,
}: ProjectSelectDropdownProps) {
  const { selectedProjectId, setSelectedProjectId } = useProjectSelection();
  const isLoading = isLoadingProjects;

  // Get the selected project to display its title
  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  return (
    <>
      <label className="-mt-8 mb-2 block text-sm font-medium text-slate-600">
        Select Project Proposal to Analyze
      </label>
      <Select
        value={selectedProjectId || ""}
        onValueChange={(value) => setSelectedProjectId(value)}
        disabled={isLoading}
      >
        <SelectTrigger className="h-auto w-full border-slate-200/90 bg-white py-3 shadow-sm transition-colors duration-200 hover:border-blue-200 [&>span]:block [&>span]:w-full [&>span]:min-w-0 [&>span]:overflow-hidden">
          <SelectValue>
            {selectedProject ? (
              <div className="flex items-center justify-between w-full gap-3 min-w-0">
                <span
                  className="font-medium flex-1 text-left truncate min-w-0"
                  title={selectedProject.project_title}
                >
                  {selectedProject.project_title}
                </span>
                <div className="flex items-center gap-2 flex-wrap shrink-0">
                  {selectedProject.overall_success_rate !== undefined && (
                    <Badge
                      variant="outline"
                      className={getSuccessRateColor(
                        selectedProject.overall_success_rate
                      )}
                    >
                      {Math.round(selectedProject.overall_success_rate)}%
                      Success
                    </Badge>
                  )}
                  {selectedProject.overall_confidence !== undefined && (
                    <Badge
                      variant="outline"
                      className="border-blue-200 bg-blue-50 text-blue-700"
                    >
                      {Math.round(selectedProject.overall_confidence)}%
                      Confidence
                    </Badge>
                  )}
                  {selectedProject.sector && (
                    <Badge
                      variant="outline"
                      className="border-yellow-200 bg-yellow-50 text-yellow-800"
                    >
                      {selectedProject.sector}
                    </Badge>
                  )}
                </div>
              </div>
            ) : isLoading ? (
              "Loading projects..."
            ) : projects.length === 0 ? (
              "No evaluated projects yet"
            ) : (
              "Choose a project proposal..."
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent className="w-(--radix-select-trigger-width) min-w-max max-w-[95vw] border-slate-200/90 bg-white/95 shadow-lg backdrop-blur-sm">
          {projects.length === 0 ? (
            <NoProjectsInDropdown />
          ) : (
            projects.map((project) => (
              <SelectItem
                key={project.id}
                value={project.id}
                className="overflow-hidden py-3 focus:bg-slate-50 focus:text-blue-800"
              >
                <div className="flex flex-col xl:flex-row xl:items-center justify-between w-full gap-2 xl:gap-3 min-w-0">
                  <div className="flex flex-col flex-1 min-w-0 overflow-hidden pr-2">
                    <span
                      className="font-medium truncate w-full text-left"
                      title={project.project_title}
                    >
                      {project.project_title}
                    </span>
                    <span
                      className="text-xs text-muted-foreground mt-1 truncate w-full text-left"
                      title={project.proponent_name}
                    >
                      {project.proponent_name} •{" "}
                      {new Date(project.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap xl:justify-end shrink-0">
                    {project.overall_success_rate !== undefined && (
                      <Badge
                        variant="outline"
                        className={getSuccessRateColor(
                          project.overall_success_rate
                        )}
                      >
                        {Math.round(project.overall_success_rate)}%
                      </Badge>
                    )}
                    {project.overall_confidence !== undefined && (
                      <Badge
                        variant="outline"
                        className="border-blue-200 bg-blue-50 text-xs text-blue-700"
                      >
                        {Math.round(project.overall_confidence)}%
                      </Badge>
                    )}
                    {project.sector && (
                      <Badge
                        variant="outline"
                        className="border-yellow-200 bg-yellow-50 text-xs text-yellow-800"
                      >
                        {project.sector}
                      </Badge>
                    )}
                  </div>
                </div>
              </SelectItem>
            ))
          )}
        </SelectContent>
      </Select>
    </>
  );
}
