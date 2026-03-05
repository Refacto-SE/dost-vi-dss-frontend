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
  adaptSectionScoresToContributingFactors,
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
import { RecommendationFeedback } from "@/components/recommendation/recommendation-feedback";
import { EvaluationErrorCard } from "@/components/evaluation/EvaluationErrorCard";
import { ProjectProposal } from "@/types/prediction";

/**
 * RecommendationPage - Displays AI-generated recommendations for project improvement
 */
export function RecommendationPage() {
  const router = useRouter();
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

  const { selectedProject, contributingFactors, aiAnalysis, recommendations } =
    useMemo(() => {
      if (!evaluationResponse?.data) {
        return {
          selectedProject: {
            id: reconciledProjectId || "",
            title: "Unknown Project",
            successRate: 0,
          } as unknown as ProjectProposal,
          contributingFactors: [],
          aiAnalysis: null,
          recommendations: [],
        };
      }

      const evaluation = evaluationResponse.data;
      return {
        selectedProject: adaptEvaluationToProjectProposal(evaluation),
        contributingFactors:
          adaptSectionScoresToContributingFactors(evaluation),
        aiAnalysis: adaptAnalysisSummary(evaluation),
        recommendations: adaptEvaluationToRecommendations(evaluation),
      };
    }, [evaluationResponse, reconciledProjectId]);

  const onNavigate = (page: "prediction" | "reports") => {
    const targetPath = page === "prediction" ? "/prediction" : "/reports";
    const destination = reconciledProjectId
      ? `${targetPath}?projectId=${encodeURIComponent(reconciledProjectId)}`
      : targetPath;

    router.push(destination);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-5 pt-5">
      <RecommendationPageHeader />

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
          ) : isLoading || !evaluationResponse?.data ? (
            <RecommendationsContentSkeleton />
          ) : (
            <>
              <RecommendationsList recommendations={recommendations} />
              <AISummarySection
                aiSummary={evaluationResponse.data.ai_summary}
              />
              <RecommendationFeedback recommendations={recommendations} />
              {selectedProject && aiAnalysis && (
                <RecommendationActions
                  onNavigate={onNavigate}
                  selectedProject={selectedProject}
                  contributingFactors={contributingFactors}
                  aiAnalysis={aiAnalysis}
                  recommendations={recommendations}
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}
