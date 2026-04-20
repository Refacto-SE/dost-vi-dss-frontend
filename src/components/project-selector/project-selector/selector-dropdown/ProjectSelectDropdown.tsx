import { useId } from "react";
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
  const selectId = useId();
  const { selectedProjectId, setSelectedProjectId } = useProjectSelection();
  const isLoading = isLoadingProjects;

  // Get the selected project to display its title
  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  return (
    <div className="@container relative isolate w-full space-y-2">
      <label
        htmlFor={selectId}
        className="relative z-1 mb-0 block text-xs font-medium leading-snug text-slate-600 sm:text-sm"
      >
        Select Project Proposal to Analyze
      </label>
      <Select
        value={selectedProjectId || ""}
        onValueChange={(value) => setSelectedProjectId(value)}
        disabled={isLoading}
      >
        <SelectTrigger
          id={selectId}
          className="relative z-0 h-auto w-full min-w-0 overflow-hidden rounded-md border-slate-200/90 bg-white py-2.5 shadow-sm transition-colors duration-200 hover:border-blue-200 sm:py-3 [&>span]:block [&>span]:w-full [&>span]:min-w-0 [&>span]:overflow-hidden *:data-[slot=select-value]:items-start *:data-[slot=select-value]:gap-2 *:data-[slot=select-value]:line-clamp-none sm:*:data-[slot=select-value]:items-center sm:*:data-[slot=select-value]:line-clamp-1"
        >
          <SelectValue>
            {selectedProject ? (
              <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
                <span
                  className="line-clamp-4 min-w-0 flex-1 text-left text-sm font-medium max-sm:wrap-break-word sm:line-clamp-1 sm:truncate"
                  title={selectedProject.project_title}
                >
                  {selectedProject.project_title}
                </span>
                <div className="hidden min-w-0 shrink-0 flex-wrap items-center gap-1.5 @min-[38rem]:flex sm:gap-2 sm:justify-end">
                  {selectedProject.overall_success_rate !== undefined && (
                    <Badge
                      variant="outline"
                      className={`text-[10px] leading-tight sm:text-xs ${getSuccessRateColor(
                        selectedProject.overall_success_rate
                      )}`}
                    >
                      {Math.round(selectedProject.overall_success_rate)}%
                      Success
                    </Badge>
                  )}
                  {selectedProject.overall_confidence !== undefined && (
                    <Badge
                      variant="outline"
                      className="border-blue-200 bg-blue-50 text-[10px] leading-tight text-blue-700 sm:text-xs"
                    >
                      {Math.round(selectedProject.overall_confidence)}%
                      Confidence
                    </Badge>
                  )}
                  {selectedProject.sector && (
                    <Badge
                      variant="outline"
                      className="max-w-full border-yellow-200 bg-yellow-50 text-[10px] leading-tight text-yellow-800 sm:max-w-48 sm:text-xs sm:truncate"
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
        <SelectContent
          position="popper"
          side="bottom"
          sideOffset={6}
          align="start"
          collisionPadding={16}
          className="z-100 @container max-w-[calc(100vw-1.5rem)] border-slate-200/90 bg-white/95 shadow-lg backdrop-blur-sm min-w-(--radix-select-trigger-width) w-[max(var(--radix-select-trigger-width),min(36rem,calc(100vw-2rem)))]"
        >
          {projects.length === 0 ? (
            <NoProjectsInDropdown />
          ) : (
            projects.map((project) => (
              <SelectItem
                key={project.id}
                value={project.id}
                className="items-start overflow-hidden py-2.5 focus:bg-slate-50 focus:text-blue-800 sm:items-center sm:py-3"
              >
                <div className="flex w-full min-w-0 flex-col gap-2 @min-[28rem]:flex-row @min-[28rem]:items-start @min-[28rem]:justify-between @min-[28rem]:gap-3">
                  <div className="flex min-w-0 flex-1 flex-col overflow-hidden pr-0 @min-[28rem]:pr-2">
                    <span
                      className="w-full text-pretty text-left text-sm font-medium leading-snug wrap-break-word sm:text-base"
                      title={project.project_title}
                    >
                      {project.project_title}
                    </span>
                    <span
                      className="mt-1 w-full text-left text-[11px] leading-snug text-muted-foreground wrap-break-word sm:text-xs"
                      title={`${project.proponent_name} • ${new Date(project.created_at).toLocaleDateString()}`}
                    >
                      {project.proponent_name} •{" "}
                      {new Date(project.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex w-full min-w-0 shrink-0 flex-wrap items-center gap-1 @min-[28rem]:w-auto @min-[28rem]:justify-end @min-[28rem]:gap-1.5">
                    {project.overall_success_rate !== undefined && (
                      <Badge
                        variant="outline"
                        className={`text-[10px] leading-tight sm:text-xs ${getSuccessRateColor(
                          project.overall_success_rate
                        )}`}
                      >
                        {Math.round(project.overall_success_rate)}%
                      </Badge>
                    )}
                    {project.overall_confidence !== undefined && (
                      <Badge
                        variant="outline"
                        className="border-blue-200 bg-blue-50 text-[10px] leading-tight text-blue-700 sm:text-xs"
                      >
                        {Math.round(project.overall_confidence)}%
                      </Badge>
                    )}
                    {project.sector && (
                      <Badge
                        variant="outline"
                        className="max-w-full border-yellow-200 bg-yellow-50 text-[10px] leading-tight text-yellow-800 sm:max-w-40 sm:text-xs sm:truncate"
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
    </div>
  );
}
