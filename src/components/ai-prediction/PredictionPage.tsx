"use client";

import { PredictionPageHeader } from "./prediction-header";
import { ProjectSelector } from "@/components/project-selector";
import { ButtonsGroup } from "./buttons-group";
import {
  getProjectData,
  getAIAnalysisSummary,
} from "@/data/mockDataPrediction";
import { useProject } from "@/components/project-selector/project-context/ProjectContext";
import { PredictionCard } from "./prediction-card";
import { AnalysisSummary } from "./project-analysis-summary";
import { ContributionBar } from "./contribution-bar";
import { EvalFeedback } from "./evaluator-feedback-card";
import { Toaster } from "sonner";

export function PredictionPage() {
  const { selectedProject } = useProject();
  const { contributingFactors } = getProjectData(selectedProject);
  const aiAnalysis = getAIAnalysisSummary(selectedProject);

  console.log("projects value:", selectedProject);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      <PredictionPageHeader />
      <ProjectSelector />
      {selectedProject && <PredictionCard selectedProject={selectedProject} />}
      <ContributionBar contributingFactors={contributingFactors} />
      <AnalysisSummary aiAnalysis={aiAnalysis} />
      <EvalFeedback />
      <ButtonsGroup />
      <Toaster />
    </div>
  );
}
