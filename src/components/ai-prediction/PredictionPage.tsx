"use client";

import { useMemo } from "react";
import { Toaster } from "sonner";
import {
  useEvaluationDetails,
  useReconciledProjectSelection,
} from "@/hooks/evaluation";
import {
  adaptEvaluationToProjectProposal,
  adaptSectionScoresToContributingFactors,
  adaptAnalysisSummary,
} from "@/utils/evaluation";
import {
  NoProjectSelectedState,
  NoProjectsEmptyState,
} from "@/components/empty-states";
import { PredictionContentSkeleton } from "./PredictionPageStates";
import { PredictionPageHeader } from "./prediction-header";
import { ProjectSelector } from "@/components/project-selector";
import { PredictionCard } from "./prediction-card";
import { ContributionBar } from "./contribution-bar";
import { AnalysisSummary } from "./project-analysis-summary";
import { EvaluatorFeedbackCard } from "./evaluator-feedback-card";
import { ButtonsGroup } from "./buttons-group";
import { EvaluationErrorCard } from "@/components/evaluation/EvaluationErrorCard";
import { PredictionTour } from "./prediction-tour";
import { useOnboardingTour } from "@/hooks/useOnboardingTour";

/**
 * PredictionPage - Displays AI evaluation results with success predictions
 */
export function PredictionPage() {
  const { shouldShowTour, markPageTourDone } = useOnboardingTour();
  const showPredictionTour = shouldShowTour("ai-prediction");

  const {
    recentProjects,
    latestProjects,
    hasProjects,
    isLoadingProjects,
    reconciledProjectId,
  } = useReconciledProjectSelection();
  const {
    data: evaluationResponse,
    isLoading,
    error,
    refetch,
    isFetching,
  } = useEvaluationDetails(reconciledProjectId);
  const hasEvaluationError = Boolean(reconciledProjectId && error);

  const { selectedProject, contributingFactors, aiAnalysis } = useMemo(() => {
    if (!evaluationResponse?.data) {
      return {
        selectedProject: null,
        contributingFactors: [],
        aiAnalysis: null,
      };
    }

    const evaluation = evaluationResponse.data;
    return {
      selectedProject: adaptEvaluationToProjectProposal(evaluation),
      contributingFactors: adaptSectionScoresToContributingFactors(evaluation),
      aiAnalysis: adaptAnalysisSummary(evaluation),
    };
  }, [evaluationResponse]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <PredictionPageHeader />

      {/* Loading State - page-level skeleton */}
      {isLoadingProjects && (
        <div className="animate-in fade-in-50 duration-300">
          <div className="flex h-24 items-center justify-center rounded-lg border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <div
                className="h-2 w-2 rounded-full bg-blue-600 animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <div
                className="h-2 w-2 rounded-full bg-blue-600 animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="h-2 w-2 rounded-full bg-blue-600 animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Show ProjectSelector only when projects exist */}
      {!isLoadingProjects && hasProjects && !hasEvaluationError && (
        <ProjectSelector
          recentProjects={recentProjects}
          latestProjects={latestProjects}
          isLoadingProjects={isLoadingProjects}
        />
      )}

      {/* Empty State - show when no projects exist */}
      {!isLoadingProjects && !hasProjects && (
        <div className="animate-in fade-in-50 duration-500">
          <NoProjectsEmptyState />
        </div>
      )}

      {/* Content area - only show when projects exist */}
      {!isLoadingProjects && hasProjects && (
        <>
          {!reconciledProjectId ? (
            <NoProjectSelectedState />
          ) : error ? (
            <EvaluationErrorCard
              error={error}
              onRetry={() => {
                void refetch();
              }}
              isRetrying={isFetching}
              projectSelector={
                <ProjectSelector
                  recentProjects={recentProjects}
                  latestProjects={latestProjects}
                  isLoadingProjects={isLoadingProjects}
                  variant="plain"
                />
              }
            />
          ) : isLoading || !selectedProject || !aiAnalysis ? (
            <PredictionContentSkeleton />
          ) : (
            <>
              <PredictionCard selectedProject={selectedProject} />
              <ContributionBar contributingFactors={contributingFactors} />
              <AnalysisSummary aiAnalysis={aiAnalysis} />
              <EvaluatorFeedbackCard
                projectId={selectedProject.id}
                contributingFactors={contributingFactors}
                feedbackState={evaluationResponse?.data.feedback_state}
              />
              <ButtonsGroup selectedProject={selectedProject} />
            </>
          )}
        </>
      )}

      {showPredictionTour && hasProjects && (
        <PredictionTour onComplete={() => markPageTourDone("ai-prediction")} />
      )}

      <Toaster />
    </div>
  );
}
