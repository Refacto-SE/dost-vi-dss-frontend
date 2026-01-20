import { PredictionPage } from "@/components/ai-prediction";
import { ProjectProvider } from "@/components/ai-prediction/ProjectContext";

export default function AIPredictionPage() {
  return (
    <ProjectProvider>
      <PredictionPage />
    </ProjectProvider>
  );
}
