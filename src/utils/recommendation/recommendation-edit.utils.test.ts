import { describe, expect, it } from "vitest";
import { Lightbulb } from "lucide-react";
import type { Recommendation } from "@/types/recommendation/recommendation.type";
import {
  cloneActionItems,
  haveActionItemsChanged,
  normalizeActionItems,
  sanitizeRecommendationForEditing,
} from "./recommendation-edit.utils";

function makeRecommendation(): Recommendation {
  return {
    id: "rec-1",
    recommendationId: "api-rec-1",
    category: "Operations",
    title: "Improve workflows",
    description: "Refine the current operational process.",
    priority: "medium",
    impact: "Medium Impact",
    icon: Lightbulb,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/20",
    actionItems: [
      {
        id: "item-1",
        recommendationId: "api-rec-1",
        description: " Review the current SOP ",
        displayOrder: 3,
      },
      {
        id: "item-2",
        recommendationId: "api-rec-1",
        description: "Train staff",
        displayOrder: 9,
      },
    ],
  };
}

describe("recommendation-edit.utils", () => {
  it("clones recommendation action items for safe editing", () => {
    const recommendation = makeRecommendation();

    const result = sanitizeRecommendationForEditing(recommendation);

    expect(result).toEqual(recommendation);
    expect(result).not.toBe(recommendation);
    expect(result.actionItems).not.toBe(recommendation.actionItems);
    expect(result.actionItems[0]).not.toBe(recommendation.actionItems[0]);
  });

  it("clones action items as new objects", () => {
    const recommendation = makeRecommendation();

    const result = cloneActionItems(recommendation.actionItems);

    expect(result).toEqual(recommendation.actionItems);
    expect(result[0]).not.toBe(recommendation.actionItems[0]);
    expect(result[1]).not.toBe(recommendation.actionItems[1]);
  });

  it("normalizes action items by trimming descriptions and resequencing display order", () => {
    const recommendation = makeRecommendation();

    expect(normalizeActionItems(recommendation.actionItems)).toEqual([
      { description: "Review the current SOP", display_order: 1 },
      { description: "Train staff", display_order: 2 },
    ]);
  });

  it("treats whitespace-only differences as unchanged action items", () => {
    const previous = makeRecommendation().actionItems;
    const next = [
      {
        id: "item-1-new",
        recommendationId: "api-rec-1",
        description: "Review the current SOP",
        displayOrder: 1,
      },
      {
        id: "item-2-new",
        recommendationId: "api-rec-1",
        description: "  Train staff  ",
        displayOrder: 2,
      },
    ];

    expect(haveActionItemsChanged(previous, next)).toBe(false);
  });

  it("detects changed action item content", () => {
    const previous = makeRecommendation().actionItems;
    const next = cloneActionItems(previous);
    next[1] = {
      ...next[1],
      description: "Train more staff",
    };

    expect(haveActionItemsChanged(previous, next)).toBe(true);
  });

  it("detects added or removed action items", () => {
    const previous = makeRecommendation().actionItems;

    expect(haveActionItemsChanged(previous, previous.slice(0, 1))).toBe(true);
  });
});
