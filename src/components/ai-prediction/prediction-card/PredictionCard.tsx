import { ProjectProposal } from "@/components/ai-prediction/ProjectContext";
import { ProjectInfo } from "./info-card";
import { PredictionResults } from "./results-card";

interface PredictionCardProps {
  selectedProject: ProjectProposal;
}

export function PredictionCard({ selectedProject }: PredictionCardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <ProjectInfo selectedProject={selectedProject} />
      <PredictionResults selectedProject={selectedProject} />
    </div>
  );
}
