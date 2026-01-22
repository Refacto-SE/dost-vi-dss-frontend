"use client";

import { PredictionPageHeader } from "./prediction-header";
import { ProjectSelector } from "./selector-card";
import { ButtonsGroup } from "./buttons-group";
import {
  getProjectData,
  getAIAnalysisSummary,
} from "@/data/mockDataPrediction";
import { useProject } from "./ProjectContext";
import { PredictionCard } from "./prediction-card";
import { AnalysisSummary } from "./project-analysis-summary";
import { ContributionBar } from "./contribution-bar";
import { EvalFeedback } from "./evaluator-feedback-card";
import { Toaster } from "sonner";

export function PredictionPage() {
  const { selectedProject } = useProject();
  const { contributingFactors } = getProjectData(selectedProject);
  const aiAnalysis = getAIAnalysisSummary(selectedProject);
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <PredictionPageHeader />
      <ProjectSelector />
      <PredictionCard selectedProject={selectedProject} />
      <ContributionBar contributingFactors={contributingFactors} />
      <AnalysisSummary aiAnalysis={aiAnalysis} />
      <EvalFeedback />
      <ButtonsGroup />
      <Toaster />
    </div>
  );
}
