import { useProject } from "../ProjectContext";
import { Card, CardContent } from "@/components/ui";
// import { toast } from 'sonner@2.0.3';
import { SelectorDropDown, ProjectSummary } from "./selector-components";

export function ProjectSelector() {
  const {
    selectedProject,
    setSelectedProject,
    getAnalyzedProjects,
    updateProject,
  } = useProject();
  const analyzedProjects = getAnalyzedProjects();

  const getSuccessRateColor = (rate: number) => {
    if (rate >= 80) return "bg-green-100 text-green-700 border-green-200";
    if (rate >= 60) return "bg-yellow-100 text-yellow-700 border-yellow-200";
    if (rate >= 40) return "bg-orange-100 text-orange-700 border-orange-200";
    return "bg-red-100 text-red-700 border-red-200";
  };

  return (
    <Card className="bg-gradient-to-r from-[#0033A0]/5 to-[#FCD116]/5 border-[#0033A0]/20">
      <CardContent className="p-6">
        <div className="space-y-4">
          <SelectorDropDown
            selectedProject={selectedProject}
            analyzedProjects={analyzedProjects}
            setSelectedProject={setSelectedProject}
            getSuccessRateColor={getSuccessRateColor}
          />

          <ProjectSummary
            selectedProject={selectedProject}
            getSuccessRateColor={getSuccessRateColor}
            getAnalyzedProjects={getAnalyzedProjects}
            updateProject={updateProject}
          />
        </div>
      </CardContent>
    </Card>
  );
}
