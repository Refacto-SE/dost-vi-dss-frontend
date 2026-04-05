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
import { EvalFeedback } from "./evaluator-feedback-card";
import { ButtonsGroup } from "./buttons-group";
import { EvaluationErrorCard } from "@/components/evaluation/EvaluationErrorCard";
import { PREDICTION_TOUR_STORAGE_KEY, PredictionTour } from "./prediction-tour";
import React from "react";

/**
 * PredictionPage - Displays AI evaluation results with success predictions
 */
export function PredictionPage() {
  const { projects, hasProjects, isLoadingProjects, reconciledProjectId } =
    useReconciledProjectSelection();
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

  const [showUploadTour, setShowUploadTour] = React.useState(false);

  React.useEffect(() => {
    const completed =
      localStorage.getItem(PREDICTION_TOUR_STORAGE_KEY) === "true";
    if (!completed) setShowUploadTour(true);
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      <PredictionPageHeader />

      {/* Loading State - page-level skeleton */}
      {isLoadingProjects && (
        <div className="animate-in fade-in-50 duration-300">
          <div className="h-24 bg-linear-to-r from-blue-50 to-red-50 rounded-lg border border-blue-200/20 flex items-center justify-center">
            <div className="flex items-center gap-2 text-gray-600">
              <div
                className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                style={{ animationDelay: "0ms" }}
              />
              <div
                className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                style={{ animationDelay: "150ms" }}
              />
              <div
                className="w-2 h-2 bg-blue-600 rounded-full animate-bounce"
                style={{ animationDelay: "300ms" }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Show ProjectSelector only when projects exist */}
      {!isLoadingProjects && hasProjects && !hasEvaluationError && (
        <ProjectSelector
          projects={projects}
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
                  projects={projects}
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
              <EvalFeedback />
              <ButtonsGroup selectedProject={selectedProject} />
            </>
          )}
        </>
      )}

      {showUploadTour && hasProjects && (
        <PredictionTour
          storageKey={PREDICTION_TOUR_STORAGE_KEY}
          onComplete={() => setShowUploadTour(false)}
        />
      )}

      <Toaster />
    </div>
  );
}
