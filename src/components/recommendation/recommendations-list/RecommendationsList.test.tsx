/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Target } from "lucide-react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Recommendation } from "@/types/recommendation/recommendation.type";

const testSpies = vi.hoisted(() => ({
  useRecommendationsEdit: vi.fn(),
  recommendationCard: vi.fn(),
  handleCancelEdit: vi.fn(),
  handleEditClick: vi.fn(),
  handleEditedDataChange: vi.fn(),
  handleSaveEdit: vi.fn(),
  handleToggleExpand: vi.fn(),
}));

vi.mock("@/hooks/recommendation", () => ({
  useRecommendationsEdit: (props: unknown) =>
    testSpies.useRecommendationsEdit(props),
}));

vi.mock("@/components/recommendation/recommendation-card", () => ({
  RecommendationCard: (props: {
    recommendation: Recommendation;
    onToggleExpand: () => void;
    onEditClick: (event: React.MouseEvent) => void;
  }) => {
    testSpies.recommendationCard(props);

    return (
      <div data-testid={`recommendation-card-${props.recommendation.id}`}>
        <button type="button" onClick={props.onToggleExpand}>
          {`toggle-${props.recommendation.id}`}
        </button>
        <button type="button" onClick={(event) => props.onEditClick(event)}>
          {`edit-${props.recommendation.id}`}
        </button>
      </div>
    );
  },
}));

import { RecommendationsList } from "./RecommendationsList";

function makeRecommendation(
  id: string,
  overrides: Partial<Recommendation> = {}
): Recommendation {
  return {
    id,
    recommendationId: `api-${id}`,
    category: "Operations",
    title: `Recommendation ${id}`,
    description: `Description ${id}`,
    priority: "medium",
    impact: "Medium Impact",
    icon: Target,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    actionItems: [
      {
        id: `item-${id}`,
        recommendationId: `api-${id}`,
        description: `Action ${id}`,
        displayOrder: 1,
      },
    ],
    ...overrides,
  };
}

function makeEditState(recommendations: Recommendation[]) {
  return {
    editedData: recommendations[1],
    editingRecommendation: recommendations[1]?.id ?? null,
    expandedCard: recommendations[0]?.id ?? null,
    handleCancelEdit: testSpies.handleCancelEdit,
    handleEditClick: testSpies.handleEditClick,
    handleEditedDataChange: testSpies.handleEditedDataChange,
    handleSaveEdit: testSpies.handleSaveEdit,
    handleToggleExpand: testSpies.handleToggleExpand,
    isSavingRecommendationId: recommendations[0]?.id ?? null,
    localRecommendations: recommendations,
  };
}

describe("RecommendationsList", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("wires recommendations into the edit hook and passes the right state to each card", () => {
    const recommendations = [
      makeRecommendation("rec-1"),
      makeRecommendation("rec-2", { impact: "Critical Impact" }),
    ];
    const onEditSave = vi.fn();

    testSpies.useRecommendationsEdit.mockReturnValue(
      makeEditState(recommendations)
    );

    render(
      <RecommendationsList
        recommendations={recommendations}
        onEditSave={onEditSave}
      />
    );

    expect(testSpies.useRecommendationsEdit).toHaveBeenCalledWith({
      recommendations,
      onEditSave,
    });
    expect(screen.getByTestId("recommendation-card-rec-1")).toBeInTheDocument();
    expect(screen.getByTestId("recommendation-card-rec-2")).toBeInTheDocument();

    const firstCardProps = testSpies.recommendationCard.mock.calls[0]?.[0];
    const secondCardProps = testSpies.recommendationCard.mock.calls[1]?.[0];

    expect(firstCardProps.isExpanded).toBe(true);
    expect(firstCardProps.isEditing).toBe(false);
    expect(firstCardProps.isSaving).toBe(true);
    expect(firstCardProps.editedData).toBeNull();

    expect(secondCardProps.isExpanded).toBe(false);
    expect(secondCardProps.isEditing).toBe(true);
    expect(secondCardProps.isSaving).toBe(false);
    expect(secondCardProps.editedData).toBe(recommendations[1]);
    expect(secondCardProps.onCancelEdit).toBe(testSpies.handleCancelEdit);
    expect(secondCardProps.onSaveEdit).toBe(testSpies.handleSaveEdit);
    expect(secondCardProps.onEditedDataChange).toBe(
      testSpies.handleEditedDataChange
    );
  });

  it("forwards toggle and edit events to the hook handlers", () => {
    const recommendations = [
      makeRecommendation("rec-1"),
      makeRecommendation("rec-2"),
    ];

    testSpies.useRecommendationsEdit.mockReturnValue(
      makeEditState(recommendations)
    );

    render(<RecommendationsList recommendations={recommendations} />);

    fireEvent.click(screen.getByRole("button", { name: "toggle-rec-1" }));
    fireEvent.click(screen.getByRole("button", { name: "edit-rec-2" }));

    expect(testSpies.handleToggleExpand).toHaveBeenCalledWith("rec-1");
    expect(testSpies.handleEditClick).toHaveBeenCalledTimes(1);
    expect(testSpies.handleEditClick.mock.calls[0]?.[1]).toEqual(
      recommendations[1]
    );
  });

  it("renders no recommendation cards when there are no recommendations", () => {
    testSpies.useRecommendationsEdit.mockReturnValue({
      editedData: null,
      editingRecommendation: null,
      expandedCard: null,
      handleCancelEdit: testSpies.handleCancelEdit,
      handleEditClick: testSpies.handleEditClick,
      handleEditedDataChange: testSpies.handleEditedDataChange,
      handleSaveEdit: testSpies.handleSaveEdit,
      handleToggleExpand: testSpies.handleToggleExpand,
      isSavingRecommendationId: null,
      localRecommendations: [],
    });

    const { container } = render(<RecommendationsList recommendations={[]} />);

    expect(testSpies.useRecommendationsEdit).toHaveBeenCalledWith({
      recommendations: [],
      onEditSave: undefined,
    });
    expect(testSpies.recommendationCard).not.toHaveBeenCalled();
    expect(
      container.querySelectorAll('[data-testid^="recommendation-card-"]')
    ).toHaveLength(0);
  });
});
