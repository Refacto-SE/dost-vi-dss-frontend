import { PredictionPage } from "@/components/ai-prediction";
import { ProjectProvider } from "@/components/project-selector";

export default function AIPredictionPage() {
  return (
    <ProjectProvider>
      <PredictionPage />
    </ProjectProvider>
  );
}
