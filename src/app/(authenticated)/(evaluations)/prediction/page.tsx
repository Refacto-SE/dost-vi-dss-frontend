import { PredictionPage } from "@/components/ai-prediction";
import { ProjectProvider } from "@/components/project-summary";

export default function AIPredictionPage() {
  return (
    <ProjectProvider>
      <PredictionPage />
    </ProjectProvider>
  );
}
