/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ProjectMinimal } from "@/types/evaluation";

const testSpies = vi.hoisted(() => ({
  push: vi.fn(),
  useEvaluationDetails: vi.fn(),
  useReconciledProjectSelection: vi.fn(),
  adaptEvaluationToRecommendations: vi.fn(),
  adaptEvaluationToProjectProposal: vi.fn(),
  adaptAnalysisSummary: vi.fn(),
  projectSelector: vi.fn(),
  recommendationsList: vi.fn(),
  aiSummarySection: vi.fn(),
  recommendationActions: vi.fn(),
  recommendationPageTour: vi.fn(),
  refetch: vi.fn().mockResolvedValue(undefined),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: testSpies.push,
  }),
}));

vi.mock("@/hooks/evaluation", () => ({
  useEvaluationDetails: (projectId: string | null | undefined) =>
    testSpies.useEvaluationDetails(projectId),
  useReconciledProjectSelection: () =>
    testSpies.useReconciledProjectSelection(),
}));

vi.mock("@/utils/evaluation", () => ({
  adaptEvaluationToRecommendations: (evaluation: unknown) =>
    testSpies.adaptEvaluationToRecommendations(evaluation),
  adaptEvaluationToProjectProposal: (evaluation: unknown) =>
    testSpies.adaptEvaluationToProjectProposal(evaluation),
  adaptAnalysisSummary: (evaluation: unknown) =>
    testSpies.adaptAnalysisSummary(evaluation),
}));

vi.mock("@/components/empty-states", () => ({
  NoProjectSelectedState: () => <div data-testid="no-project-selected" />,
  NoProjectsEmptyState: () => <div data-testid="no-projects" />,
}));

vi.mock("@/components/recommendation/RecommendationsPageStates", () => ({
  RecommendationsContentSkeleton: () => (
    <div data-testid="recommendations-skeleton" />
  ),
}));

vi.mock("@/components/recommendation/recommendation-header", () => ({
  RecommendationPageHeader: () => (
    <div data-testid="recommendation-page-header" />
  ),
}));

vi.mock("@/components/project-selector", () => ({
  ProjectSelector: (props: unknown) => {
    testSpies.projectSelector(props);
    const variant = (props as { variant?: string }).variant ?? "default";
    return <div data-testid={`project-selector-${variant}`} />;
  },
}));

vi.mock("@/components/recommendation/recommendations-list", () => ({
  RecommendationsList: (props: unknown) => {
    testSpies.recommendationsList(props);
    return <div data-testid="recommendations-list" />;
  },
}));

vi.mock("@/components/recommendation/ai-summary-section", () => ({
  AISummarySection: (props: { aiSummary: string }) => {
    testSpies.aiSummarySection(props);
    return <div data-testid="ai-summary-section">{props.aiSummary}</div>;
  },
}));

vi.mock("@/components/recommendation/recommendation-actions", () => ({
  RecommendationActions: (props: {
    onNavigateToPrediction: () => void;
    selectedProject: { id: string };
  }) => {
    testSpies.recommendationActions(props);
    return (
      <button
        type="button"
        onClick={props.onNavigateToPrediction}
      >{`navigate-${props.selectedProject.id}`}</button>
    );
  },
}));

vi.mock("@/components/evaluation/EvaluationErrorCard", () => ({
  EvaluationErrorCard: (props: {
    onRetry: () => void;
    projectSelector: React.ReactNode;
  }) => (
    <div data-testid="evaluation-error-card">
      <button type="button" onClick={props.onRetry}>
        retry-evaluation
      </button>
      {props.projectSelector}
    </div>
  ),
}));

vi.mock("@/components/recommendation/recommendation-page-tour", () => ({
  RecommendationPageTour: (props: { isReady: boolean }) => {
    testSpies.recommendationPageTour(props);
    return <div data-testid="recommendation-tour">{String(props.isReady)}</div>;
  },
}));

import { RecommendationPage } from "./RecommendationPage";

type SelectionState = {
  recentProjects: ProjectMinimal[];
  latestProjects: ProjectMinimal[];
  hasProjects: boolean;
  isLoadingProjects: boolean;
  reconciledProjectId: string | null;
};
type EvaluationState = {
  data: { data?: { ai_summary: string; evaluated_at?: string } };
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  isFetching: boolean;
};

function makeSelectionState(overrides: Partial<SelectionState> = {}) {
  return {
    recentProjects: [],
    latestProjects: [
      {
        id: "project-1",
        project_title: "Project One",
        proponent_name: "Proponent",
        created_at: "2026-04-12T00:00:00.000Z",
      },
    ],
    hasProjects: true,
    isLoadingProjects: false,
    reconciledProjectId: "project/1 name",
    ...overrides,
  };
}

function makeEvaluationState(overrides: Partial<EvaluationState> = {}) {
  return {
    data: {
      data: {
        ai_summary: "AI summary",
        evaluated_at: "2026-04-12T00:00:00Z",
      },
    },
    isLoading: false,
    error: null,
    refetch: testSpies.refetch,
    isFetching: false,
    ...overrides,
  };
}

describe("RecommendationPage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    testSpies.useReconciledProjectSelection.mockReturnValue(
      makeSelectionState()
    );
    testSpies.useEvaluationDetails.mockReturnValue(makeEvaluationState());
    testSpies.adaptEvaluationToProjectProposal.mockReturnValue({
      id: "project/1 name",
      title: "Project One",
      proponent: "Proponent",
      sector: "Agriculture",
      budget: "1000000",
      submissionDate: "2026-04-12",
      status: "Likely Successful",
      successRate: 90,
      confidence: 91,
    });
    testSpies.adaptAnalysisSummary.mockReturnValue({
      strengths: "Clear value",
      areasForAttention: "Timeline",
      marketAssessment: "Good fit",
    });
    testSpies.adaptEvaluationToRecommendations.mockReturnValue([
      { id: "rec-1", title: "Recommendation 1" },
    ]);
  });

  it("shows the empty state when there are no projects", () => {
    testSpies.useReconciledProjectSelection.mockReturnValue(
      makeSelectionState({
        recentProjects: [],
        latestProjects: [],
        hasProjects: false,
        reconciledProjectId: null,
      })
    );

    render(<RecommendationPage />);

    expect(screen.getByTestId("no-projects")).toBeInTheDocument();
    expect(
      screen.queryByTestId("project-selector-default")
    ).not.toBeInTheDocument();
    expect(screen.getByTestId("recommendation-tour")).toHaveTextContent(
      "false"
    );
  });

  it("shows the no-selection state when no project is reconciled", () => {
    testSpies.useReconciledProjectSelection.mockReturnValue(
      makeSelectionState({ reconciledProjectId: null })
    );

    render(<RecommendationPage />);

    expect(screen.getByTestId("no-project-selected")).toBeInTheDocument();
    expect(screen.getByTestId("project-selector-default")).toBeInTheDocument();
    expect(
      screen.queryByTestId("recommendations-list")
    ).not.toBeInTheDocument();
  });

  it("renders the evaluation error card and retries when requested", () => {
    testSpies.useEvaluationDetails.mockReturnValue(
      makeEvaluationState({ error: new Error("Failed to load evaluation") })
    );

    render(<RecommendationPage />);

    expect(screen.getByTestId("evaluation-error-card")).toBeInTheDocument();
    expect(screen.getByTestId("project-selector-plain")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "retry-evaluation" }));
    expect(testSpies.refetch).toHaveBeenCalledTimes(1);
  });

  it("shows the content skeleton while evaluation details are loading", () => {
    testSpies.useEvaluationDetails.mockReturnValue(
      makeEvaluationState({ data: {}, isLoading: true })
    );

    render(<RecommendationPage />);

    expect(screen.getByTestId("recommendations-skeleton")).toBeInTheDocument();
  });

  it("renders recommendation content and navigates back to prediction", () => {
    render(<RecommendationPage />);

    expect(
      screen.getByTestId("recommendation-page-header")
    ).toBeInTheDocument();
    expect(screen.getByTestId("project-selector-default")).toBeInTheDocument();
    expect(screen.getByTestId("recommendations-list")).toBeInTheDocument();
    expect(screen.getByTestId("ai-summary-section")).toHaveTextContent(
      "AI summary"
    );
    expect(screen.getByTestId("recommendation-tour")).toHaveTextContent("true");
    fireEvent.click(
      screen.getByRole("button", { name: "navigate-project/1 name" })
    );

    expect(testSpies.adaptEvaluationToProjectProposal).toHaveBeenCalledWith({
      ai_summary: "AI summary",
      evaluated_at: "2026-04-12T00:00:00Z",
    });
    expect(testSpies.adaptAnalysisSummary).toHaveBeenCalledWith({
      ai_summary: "AI summary",
      evaluated_at: "2026-04-12T00:00:00Z",
    });
    expect(testSpies.adaptEvaluationToRecommendations).toHaveBeenCalledWith({
      ai_summary: "AI summary",
      evaluated_at: "2026-04-12T00:00:00Z",
    });
    expect(testSpies.push).toHaveBeenCalledWith(
      "/prediction?projectId=project%2F1%20name"
    );
  });
});
