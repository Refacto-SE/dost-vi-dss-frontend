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
import { projectListSublineDate } from "@/utils/selector";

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
        <SelectTrigger className="h-auto! min-h-11 w-full border-slate-200/90 bg-white py-2 px-3 shadow-sm transition-colors duration-200 hover:border-blue-200 md:min-h-[52px] md:py-3 [&>span]:flex [&>span]:w-full [&>span]:min-w-0 [&>span]:flex-col [&>span]:justify-center">
          <SelectValue>
            {selectedProject ? (
              <div className="flex w-full min-w-0 flex-col gap-2 md:flex-row md:items-center md:justify-between md:gap-3">
                <span
                  className="line-clamp-2 min-w-0 flex-1 text-left text-xs font-medium md:line-clamp-1 md:truncate md:text-sm"
                  title={selectedProject.project_title}
                >
                  {selectedProject.project_title}
                </span>
                <div className="flex w-full min-w-0 shrink-0 flex-wrap items-center gap-1 md:w-auto md:justify-end md:gap-2">
                  {selectedProject.overall_success_rate !== undefined && (
                    <Badge
                      variant="outline"
                      className={`whitespace-nowrap text-[9px] leading-tight md:text-xs ${getSuccessRateColor(
                        selectedProject.overall_success_rate
                      )}`}
                    >
                      {Math.round(selectedProject.overall_success_rate)}%
                      <span className="hidden md:inline ml-0.5">Success</span>
                    </Badge>
                  )}
                  {selectedProject.overall_confidence !== undefined && (
                    <Badge
                      variant="outline"
                      className="whitespace-nowrap border-blue-200 bg-blue-50 text-blue-700 text-[9px] md:text-xs"
                    >
                      {Math.round(selectedProject.overall_confidence)}%
                      <span className="hidden md:inline ml-0.5">Conf</span>
                    </Badge>
                  )}
                  {selectedProject.sector && (
                    <Badge
                      variant="outline"
                      className="whitespace-nowrap border-yellow-200 bg-yellow-50 text-yellow-800 text-[9px] md:text-xs"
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
        <SelectContent className="w-[calc(var(--radix-select-trigger-width)-0.5rem)] max-w-[95vw] border-slate-200/90 bg-white/95 shadow-lg backdrop-blur-sm">
          {projects.length === 0 ? (
            <NoProjectsInDropdown />
          ) : (
            projects.map((project) => (
              <SelectItem
                key={project.id}
                value={project.id}
                className="overflow-hidden py-2 px-2 md:py-3 focus:bg-slate-50 focus:text-blue-800"
              >
                <div className="flex w-full min-w-0 flex-col gap-1 md:gap-2">
                  <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                    <span
                      className="w-full text-pretty text-left text-xs font-medium leading-tight md:text-sm md:leading-snug"
                      title={project.project_title}
                    >
                      {project.project_title}
                    </span>
                    <span
                      className="mt-0.5 w-full text-left text-[10px] leading-tight text-muted-foreground md:mt-1 md:text-[11px] md:leading-snug"
                      title={`${project.proponent_name} • ${projectListSublineDate(project)}`}
                    >
                      {project.proponent_name} •{" "}
                      {projectListSublineDate(project)}
                    </span>
                  </div>
                  <div className="flex w-full min-w-0 shrink-0 flex-wrap items-center gap-0.5 md:gap-1">
                    {project.overall_success_rate !== undefined && (
                      <Badge
                        variant="outline"
                        className={`whitespace-nowrap text-[8px] leading-tight md:text-[10px] ${getSuccessRateColor(
                          project.overall_success_rate
                        )}`}
                      >
                        {Math.round(project.overall_success_rate)}%
                      </Badge>
                    )}
                    {project.overall_confidence !== undefined && (
                      <Badge
                        variant="outline"
                        className="whitespace-nowrap border-blue-200 bg-blue-50 text-blue-700 text-[8px] md:text-[10px]"
                      >
                        {Math.round(project.overall_confidence)}%
                      </Badge>
                    )}
                    {project.sector && (
                      <Badge
                        variant="outline"
                        className="whitespace-nowrap border-yellow-200 bg-yellow-50 text-yellow-800 text-[8px] md:text-[10px]"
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
