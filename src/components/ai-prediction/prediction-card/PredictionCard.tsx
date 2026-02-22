import { ProjectProposal } from "@/types/prediction";
import { ProjectInfo } from "./info-card";
import { PredictionResults } from "./results-card";

interface PredictionCardProps {
  selectedProject: ProjectProposal;
}

export function PredictionCard({ selectedProject }: PredictionCardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
      <ProjectInfo key={selectedProject.id} selectedProject={selectedProject} />
      <PredictionResults selectedProject={selectedProject} />
    </div>
  );
}
