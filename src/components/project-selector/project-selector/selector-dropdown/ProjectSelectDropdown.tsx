import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useProjectSelection } from "@/stores";
import { NoProjectsInDropdown } from "@/components/empty-states";
import { ProjectMinimal } from "@/types/evaluation";
import { projectListSublineDate } from "@/utils/selector";

interface ProjectSelectDropdownProps {
  recentProjects: ProjectMinimal[];
  latestProjects: ProjectMinimal[];
  isLoadingProjects: boolean;
}

export function ProjectSelectDropdown({
  recentProjects,
  latestProjects,
  isLoadingProjects,
}: ProjectSelectDropdownProps) {
  const { selectedProjectId, setSelectedProjectId } = useProjectSelection();
  const isLoading = isLoadingProjects;
  const projects = [...recentProjects, ...latestProjects];

  // Get the selected project to display its title
  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  const renderProjectItem = (project: ProjectMinimal) => (
    <SelectItem
      key={project.id}
      value={project.id}
      className="overflow-hidden items-start px-2 py-1 focus:bg-slate-50 focus:text-blue-800 data-[state=checked]:bg-blue-50/70 data-[state=checked]:text-blue-900 md:py-1.5"
    >
      <div className="flex w-full min-w-0 flex-col gap-0.5">
        <span
          className="w-full text-pretty text-left text-xs font-medium leading-tight md:text-sm md:leading-snug"
          title={project.project_title}
        >
          {project.project_title}
        </span>
        <span
          className="w-full text-left text-[10px] leading-tight text-muted-foreground md:text-[11px] md:leading-snug"
          title={`${project.proponent_name} • ${projectListSublineDate(project)}`}
        >
          {project.proponent_name} • {projectListSublineDate(project)}
        </span>
      </div>
    </SelectItem>
  );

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
              <div className="flex w-full min-w-0 flex-col gap-1">
                <span
                  className="line-clamp-2 min-w-0 flex-1 text-left text-xs font-semibold text-slate-900 md:line-clamp-1 md:truncate md:text-sm"
                  title={selectedProject.project_title}
                >
                  {selectedProject.project_title}
                </span>
                <span className="text-left text-[10px] text-muted-foreground md:text-xs">
                  {selectedProject.proponent_name} •{" "}
                  {projectListSublineDate(selectedProject)}
                </span>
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
          ) : recentProjects.length > 0 ? (
            <>
              <SelectGroup>
                <SelectLabel>Recent</SelectLabel>
                {recentProjects.map(renderProjectItem)}
              </SelectGroup>
              {latestProjects.length > 0 && <SelectSeparator />}
              {latestProjects.length > 0 && (
                <SelectGroup>
                  <SelectLabel>Latest</SelectLabel>
                  {latestProjects.map(renderProjectItem)}
                </SelectGroup>
              )}
            </>
          ) : (
            latestProjects.map(renderProjectItem)
          )}
        </SelectContent>
      </Select>
    </>
  );
}
