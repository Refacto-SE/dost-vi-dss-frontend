"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  useEvaluationDetails,
  useReconciledProjectSelection,
} from "@/hooks/evaluation";
import {
  adaptEvaluationToRecommendations,
  adaptEvaluationToProjectProposal,
  adaptAnalysisSummary,
} from "@/utils/evaluation";
import {
  NoProjectSelectedState,
  NoProjectsEmptyState,
} from "@/components/empty-states";
import { RecommendationsContentSkeleton } from "@/components/recommendation/RecommendationsPageStates";
import { RecommendationPageHeader } from "@/components/recommendation/recommendation-header";
import { ProjectSelector } from "@/components/project-selector";
import { RecommendationActions } from "@/components/recommendation/recommendation-actions";
import { RecommendationsList } from "@/components/recommendation/recommendations-list";
import { AISummarySection } from "@/components/recommendation/ai-summary-section";
import { EvaluationErrorCard } from "@/components/evaluation/EvaluationErrorCard";
import { ProjectProposal } from "@/types/prediction";
import { RecommendationPageTour } from "@/components/recommendation/recommendation-page-tour";

/**
 * RecommendationPage - Displays AI-generated recommendations for project improvement
 */
export function RecommendationPage() {
  const router = useRouter();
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

  // tour ready only after projects exist
  const isRecommendationTourReady =
    !isLoadingProjects &&
    hasProjects &&
    Boolean(reconciledProjectId) &&
    !hasEvaluationError &&
    !error &&
    !isLoading &&
    Boolean(evaluationResponse?.data?.evaluated_at);

  const { selectedProject, aiAnalysis, recommendations } = useMemo(() => {
    if (!evaluationResponse?.data) {
      return {
        selectedProject: {
          id: reconciledProjectId || "",
          title: "Unknown Project",
          successRate: 0,
        } as unknown as ProjectProposal,
        aiAnalysis: null,
        recommendations: [],
      };
    }

    const evaluation = evaluationResponse.data;
    return {
      selectedProject: adaptEvaluationToProjectProposal(evaluation),
      aiAnalysis: adaptAnalysisSummary(evaluation),
      recommendations: adaptEvaluationToRecommendations(evaluation),
    };
  }, [evaluationResponse, reconciledProjectId]);

  const onNavigateToPrediction = () => {
    const destination = reconciledProjectId
      ? `/prediction?projectId=${encodeURIComponent(reconciledProjectId)}`
      : "/prediction";

    router.push(destination);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <RecommendationPageHeader />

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
          ) : isLoading || !evaluationResponse?.data ? (
            <RecommendationsContentSkeleton />
          ) : (
            <>
              <RecommendationsList recommendations={recommendations} />
              <AISummarySection
                aiSummary={evaluationResponse.data.ai_summary}
              />
              {selectedProject && aiAnalysis && (
                <RecommendationActions
                  onNavigateToPrediction={onNavigateToPrediction}
                  selectedProject={selectedProject}
                />
              )}
            </>
          )}
        </>
      )}

      <RecommendationPageTour isReady={isRecommendationTourReady} />
    </div>
  );
}
