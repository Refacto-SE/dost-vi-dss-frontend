/** @vitest-environment jsdom */
import * as React from "react";
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Target } from "lucide-react";
import type { ComponentProps, MouseEvent, ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Recommendation } from "@/types/recommendation/recommendation.type";

const testSpies = vi.hoisted(() => ({
  header: vi.fn(),
  actionItemsSection: vi.fn(),
}));
vi.mock("@/components/ui/card", () => ({
  Card: ({ children, className, onClick }: CardProps) => (
    <div
      data-testid="recommendation-card"
      className={className}
      onClick={onClick}
    >
      {children}
    </div>
  ),
  CardContent: ({ children, className, onClick }: CardContentProps) => (
    <div
      data-testid="recommendation-card-content"
      className={className}
      onClick={onClick}
    >
      {children}
    </div>
  ),
  CardHeader: ({ children }: { children: ReactNode }) => <div>{children}</div>,
}));
vi.mock("@/components/ui/button", () => ({
  Button: ({ children, onClick, disabled, ...props }: ButtonProps) => (
    <button type="button" onClick={onClick} disabled={disabled} {...props}>
      {children}
    </button>
  ),
}));
vi.mock("@/components/ui/separator", () => ({
  Separator: () => <hr />,
}));
vi.mock("./RecommendationCardHeader", () => ({
  RecommendationCardHeader: (props: unknown) => {
    testSpies.header(props);
    return <div data-testid="recommendation-card-header" />;
  },
}));
vi.mock("@/components/recommendation/recommendation-card", () => ({
  ActionItemsSection: (props: unknown) => {
    testSpies.actionItemsSection(props);
    return <div data-testid="action-items-section" />;
  },
}));
vi.mock(
  "@/components/recommendation/recommendation-card/editable-field/EditableField",
  () => ({
    EditableField: ({
      label,
      value,
      onChange,
    }: {
      label: string;
      value: string;
      onChange: (value: string) => void;
    }) => (
      <button
        type="button"
        onClick={() => onChange(`${label} updated`)}
      >{`${label}:${value}`}</button>
    ),
  })
);
import { RecommendationCard } from "./RecommendationCard";
type CardProps = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};
type CardContentProps = {
  children: ReactNode;
  className?: string;
  onClick?: (event: MouseEvent<HTMLDivElement>) => void;
};
type ButtonProps = {
  children: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
};
function makeRecommendation(
  overrides: Partial<Recommendation> = {}
): Recommendation {
  return {
    id: "rec-1",
    recommendationId: "api-rec-1",
    category: "Operations",
    title: "Improve process flow",
    description: "Reduce unnecessary handoffs.",
    priority: "medium",
    impact: "Medium Impact",
    icon: Target,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
    actionItems: [
      {
        id: "item-1",
        recommendationId: "api-rec-1",
        description: "Document the current workflow",
        displayOrder: 1,
      },
    ],
    ...overrides,
  };
}
function renderCard(
  overrides: Partial<ComponentProps<typeof RecommendationCard>> = {}
) {
  const recommendation = overrides.recommendation ?? makeRecommendation();
  return render(
    <RecommendationCard
      recommendation={recommendation}
      isExpanded={false}
      isEditing={false}
      isSaving={false}
      onToggleExpand={vi.fn()}
      onEditClick={vi.fn()}
      onCancelEdit={vi.fn()}
      onSaveEdit={vi.fn()}
      editedData={null}
      onEditedDataChange={vi.fn()}
      {...overrides}
    />
  );
}
describe("RecommendationCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("toggles expansion only when the card is interactive", () => {
    const onToggleExpand = vi.fn();
    const recommendation = makeRecommendation();
    const { rerender } = renderCard({ recommendation, onToggleExpand });
    fireEvent.click(screen.getByTestId("recommendation-card"));
    expect(onToggleExpand).toHaveBeenCalledTimes(1);
    rerender(
      <RecommendationCard
        recommendation={recommendation}
        isExpanded
        isEditing
        isSaving={false}
        onToggleExpand={onToggleExpand}
        onEditClick={vi.fn()}
        onCancelEdit={vi.fn()}
        onSaveEdit={vi.fn()}
        editedData={recommendation}
        onEditedDataChange={vi.fn()}
      />
    );
    fireEvent.click(screen.getByTestId("recommendation-card"));
    rerender(
      <RecommendationCard
        recommendation={recommendation}
        isExpanded
        isEditing={false}
        isSaving
        onToggleExpand={onToggleExpand}
        onEditClick={vi.fn()}
        onCancelEdit={vi.fn()}
        onSaveEdit={vi.fn()}
        editedData={null}
        onEditedDataChange={vi.fn()}
      />
    );
    fireEvent.click(screen.getByTestId("recommendation-card"));
    expect(onToggleExpand).toHaveBeenCalledTimes(1);
  });
  it("uses edited data while editing and updates individual fields", () => {
    const recommendation = makeRecommendation();
    const editedData = makeRecommendation({
      title: "Edited title",
      description: "Edited description",
      impact: "Critical Impact",
    });
    const onEditedDataChange = vi.fn();
    renderCard({
      recommendation,
      isExpanded: true,
      isEditing: true,
      editedData,
      onEditedDataChange,
    });
    expect(
      screen.getByText("Recommendation Title:Edited title")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Recommendation Description:Edited description")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Impact Level:Critical Impact")
    ).toBeInTheDocument();
    fireEvent.click(screen.getByText("Recommendation Title:Edited title"));
    fireEvent.click(
      screen.getByText("Recommendation Description:Edited description")
    );
    fireEvent.click(screen.getByText("Impact Level:Critical Impact"));
    expect(onEditedDataChange).toHaveBeenNthCalledWith(1, {
      ...editedData,
      title: "Recommendation Title updated",
    });
    expect(onEditedDataChange).toHaveBeenNthCalledWith(2, {
      ...editedData,
      description: "Recommendation Description updated",
    });
    expect(onEditedDataChange).toHaveBeenNthCalledWith(3, {
      ...editedData,
      impact: "Impact Level updated",
    });

    expect(testSpies.header).toHaveBeenCalledWith(
      expect.objectContaining({ recommendation, isEditing: true, editedData })
    );
    expect(testSpies.actionItemsSection).toHaveBeenCalledWith(
      expect.objectContaining({
        recommendation,
        isEditing: true,
        editedData,
        onEditedDataChange,
      })
    );
  });
  it("does not try to update fields when edited data is missing", () => {
    const onEditedDataChange = vi.fn();
    renderCard({
      recommendation: makeRecommendation(),
      isExpanded: true,
      isEditing: true,
      editedData: null,
      onEditedDataChange,
    });
    fireEvent.click(
      screen.getByText("Recommendation Title:Improve process flow")
    );
    expect(onEditedDataChange).not.toHaveBeenCalled();
  });
  it("handles cancel and save actions without bubbling to the card container", () => {
    const onToggleExpand = vi.fn();
    const onCancelEdit = vi.fn();
    const onSaveEdit = vi.fn().mockResolvedValue(undefined);
    renderCard({
      recommendation: makeRecommendation(),
      isExpanded: true,
      isEditing: true,
      onToggleExpand,
      onCancelEdit,
      onSaveEdit,
      editedData: makeRecommendation(),
    });
    fireEvent.click(screen.getByRole("button", { name: /cancel/i }));
    fireEvent.click(screen.getByRole("button", { name: /save changes/i }));
    expect(onCancelEdit).toHaveBeenCalledTimes(1);
    expect(onSaveEdit).toHaveBeenCalledTimes(1);
    expect(onToggleExpand).not.toHaveBeenCalled();
  });
  it("shows the saving state and blocks save clicks while saving", () => {
    const onSaveEdit = vi.fn();
    renderCard({
      recommendation: makeRecommendation(),
      isExpanded: true,
      isEditing: true,
      isSaving: true,
      onSaveEdit,
      editedData: makeRecommendation(),
    });
    const saveButton = screen.getByRole("button", { name: /saving/i });
    expect(saveButton).toBeDisabled();
    fireEvent.click(saveButton);
    expect(onSaveEdit).not.toHaveBeenCalled();
  });
});
