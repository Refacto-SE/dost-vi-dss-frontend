/** @vitest-environment jsdom */
import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { Target } from "lucide-react";
import { describe, expect, it, vi } from "vitest";
import type { Recommendation } from "@/types/recommendation/recommendation.type";
import { MAX_ACTION_ITEM_LENGTH } from "@/utils/recommendation";
import { ActionItemsSection } from "./ActionItemsSection";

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
      {
        id: "item-2",
        recommendationId: "api-rec-1",
        description: "Remove duplicate approval steps",
        displayOrder: 2,
      },
    ],
    ...overrides,
  };
}

describe("ActionItemsSection", () => {
  it("renders action items as a read-only list when not editing", () => {
    render(
      <ActionItemsSection
        recommendation={makeRecommendation()}
        isEditing={false}
        editedData={null}
        onEditedDataChange={vi.fn()}
      />
    );

    expect(
      screen.getByText("Document the current workflow")
    ).toBeInTheDocument();
    expect(
      screen.getByText("Remove duplicate approval steps")
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /\+ add action item/i })
    ).not.toBeInTheDocument();
  });

  it("updates an edited action item and trims values to the max allowed length", () => {
    const onEditedDataChange = vi.fn();
    const editedData = makeRecommendation();
    const nextValue = "x".repeat(MAX_ACTION_ITEM_LENGTH + 10);

    render(
      <ActionItemsSection
        recommendation={makeRecommendation()}
        isEditing
        editedData={editedData}
        onEditedDataChange={onEditedDataChange}
      />
    );

    fireEvent.change(
      screen.getByDisplayValue("Document the current workflow"),
      {
        target: { value: nextValue },
      }
    );

    expect(onEditedDataChange).toHaveBeenCalledWith({
      ...editedData,
      actionItems: [
        {
          id: "item-1",
          recommendationId: "api-rec-1",
          description: "x".repeat(MAX_ACTION_ITEM_LENGTH),
          displayOrder: 1,
        },
        {
          id: "item-2",
          recommendationId: "api-rec-1",
          description: "Remove duplicate approval steps",
          displayOrder: 2,
        },
      ],
    });
  });

  it("adds a new empty action item with the next display order", () => {
    const onEditedDataChange = vi.fn();
    const editedData = makeRecommendation();

    render(
      <ActionItemsSection
        recommendation={makeRecommendation()}
        isEditing
        editedData={editedData}
        onEditedDataChange={onEditedDataChange}
      />
    );

    fireEvent.click(
      screen.getByRole("button", { name: /\+ add action item/i })
    );

    expect(onEditedDataChange).toHaveBeenCalledWith({
      ...editedData,
      actionItems: [
        ...editedData.actionItems,
        {
          description: "",
          displayOrder: 3,
        },
      ],
    });
  });

  it("removes an action item and reorders the remaining items", () => {
    const onEditedDataChange = vi.fn();
    const editedData = makeRecommendation();
    const { container } = render(
      <ActionItemsSection
        recommendation={makeRecommendation()}
        isEditing
        editedData={editedData}
        onEditedDataChange={onEditedDataChange}
      />
    );

    const removeButtons = container.querySelectorAll("button");
    fireEvent.click(removeButtons[0]!);

    expect(onEditedDataChange).toHaveBeenCalledWith({
      ...editedData,
      actionItems: [
        {
          id: "item-2",
          recommendationId: "api-rec-1",
          description: "Remove duplicate approval steps",
          displayOrder: 1,
        },
      ],
    });
  });

  it("shows the empty editing state when there are no action items yet", () => {
    render(
      <ActionItemsSection
        recommendation={makeRecommendation()}
        isEditing
        editedData={makeRecommendation({ actionItems: [] })}
        onEditedDataChange={vi.fn()}
      />
    );

    expect(
      screen.getByText("No action items yet. Add one to continue.")
    ).toBeInTheDocument();
    expect(
      screen.getByText("At least one item is required")
    ).toBeInTheDocument();
  });
});
