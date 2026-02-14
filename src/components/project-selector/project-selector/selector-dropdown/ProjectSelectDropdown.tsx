import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { getSuccessRateColor } from "@/utils/prediction";
import { useReconciledProjectSelection } from "@/hooks/evaluation";
import { useProjectSelection } from "@/stores";
import { NoProjectsInDropdown } from "@/components/empty-states";

export function ProjectSelectDropdown() {
  const { projects, isLoadingProjects } = useReconciledProjectSelection();
  const { selectedProjectId, setSelectedProjectId } = useProjectSelection();
  const isLoading = isLoadingProjects;

  // Get the selected project to display its title
  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  return (
    <div>
      <label className=" text-gray-600 text-sm font-medium mb-2 block -mt-8">
        Select Project Proposal to Analyze
      </label>
      <Select
        value={selectedProjectId || ""}
        onValueChange={(value) => setSelectedProjectId(value)}
        disabled={isLoading}
      >
        <SelectTrigger className="bg-white w-full shadow-sm border-blue/20 h-auto py-3">
          <SelectValue>
            {selectedProject ? (
              <div className="flex items-center justify-between w-full gap-3">
                <span className="font-medium flex-1 text-left">
                  {selectedProject.project_title}
                </span>
                <div className="flex items-center gap-2 flex-wrap">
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
                      className="border-blue-300 bg-blue-50 text-blue-700"
                    >
                      {Math.round(selectedProject.overall_confidence)}%
                      Confidence
                    </Badge>
                  )}
                  {selectedProject.sector && (
                    <Badge
                      variant="outline"
                      className="border-purple-300 bg-purple-50 text-purple-700"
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
        <SelectContent className=" border-blue/20">
          {projects.length === 0 ? (
            <NoProjectsInDropdown />
          ) : (
            projects.map((project) => (
              <SelectItem
                key={project.id}
                value={project.id}
                className="focus:bg-white focus:text-blue-800 py-3"
              >
                <div className="flex items-start justify-between w-full gap-3">
                  <div className="flex flex-col flex-1">
                    <span className="font-medium">{project.project_title}</span>
                    <span className="text-xs text-muted-foreground mt-1">
                      {project.proponent_name} •{" "}
                      {new Date(project.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap justify-end">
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
                        className="border-blue-300 bg-blue-50 text-blue-700 text-xs"
                      >
                        {Math.round(project.overall_confidence)}%
                      </Badge>
                    )}
                    {project.sector && (
                      <Badge
                        variant="outline"
                        className="border-purple-300 bg-purple-50 text-purple-700 text-xs"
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
