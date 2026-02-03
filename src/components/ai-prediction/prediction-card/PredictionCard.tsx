import { ProjectProposal } from "@/types/prediction";
import { ProjectInfo } from "./info-card";
import { PredictionResults } from "./results-card";

interface PredictionCardProps {
  activeProject: ProjectProposal;
}

export function PredictionCard({ activeProject }: PredictionCardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <ProjectInfo activeProject={activeProject} />
      <PredictionResults activeProject={activeProject} />
    </div>
  );
}
