import { Lightbulb } from "lucide-react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Recommendation } from "../../types/recommendation/recommendation.type";
import {
  MAX_ACTION_ITEM_LENGTH,
  MAX_RECOMMENDATION_DESCRIPTION_LENGTH,
  MAX_RECOMMENDATION_TITLE_LENGTH,
} from "./recommendation-edit.utils";
import {
  buildRecommendationPayload,
  executeRecommendationSaveOperation,
  persistRecommendationChanges,
  validateEditedRecommendation,
} from "./recommendation-edit.helpers";
const mockToast = vi.hoisted(() => ({
  error: vi.fn(),
  promise: vi.fn(),
}));
vi.mock("sonner", () => ({
  toast: {
    error: mockToast.error,
    promise: mockToast.promise,
  },
}));
function createRecommendation(
  overrides: Partial<Recommendation> = {}
): Recommendation {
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
        displayOrder: 7,
      },
    ],
    ...overrides,
  };
}
function expectValidationError(
  recommendation: Recommendation,
  expectedMessage: string
) {
  expect(validateEditedRecommendation(recommendation)).toBeNull();
  expect(mockToast.error).toHaveBeenCalledWith(expectedMessage);
}
describe("recommendation-edit.helpers", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  it("validates and normalizes edited recommendation data", () => {
    const result = validateEditedRecommendation(
      createRecommendation({
        title: "  Improve workflows  ",
        description: "  Refine the current operational process.  ",
        actionItems: [
          {
            description: " Review the current SOP ",
            displayOrder: 5,
          },
          {
            description: " Train staff ",
            displayOrder: 9,
          },
        ],
      })
    );

    expect(result).toEqual({
      trimmedTitle: "Improve workflows",
      trimmedDescription: "Refine the current operational process.",
      normalizedActionItems: [
        { description: "Review the current SOP", display_order: 1 },
        { description: "Train staff", display_order: 2 },
      ],
    });
    expect(mockToast.error).not.toHaveBeenCalled();
  });
  it("shows an error when the title is empty", () => {
    expectValidationError(
      createRecommendation({ title: "   " }),
      "Recommendation title is required."
    );
  });
  it("shows an error when the description is empty", () => {
    expectValidationError(
      createRecommendation({ description: "   " }),
      "Recommendation description is required."
    );
  });
  it("shows an error when the title is too long", () => {
    expectValidationError(
      createRecommendation({
        title: "x".repeat(MAX_RECOMMENDATION_TITLE_LENGTH + 1),
      }),
      `Recommendation title must be ${MAX_RECOMMENDATION_TITLE_LENGTH} characters or fewer.`
    );
  });
  it("shows an error when the description is too long", () => {
    expectValidationError(
      createRecommendation({
        description: "x".repeat(MAX_RECOMMENDATION_DESCRIPTION_LENGTH + 1),
      }),
      `Recommendation description must be ${MAX_RECOMMENDATION_DESCRIPTION_LENGTH} characters or fewer.`
    );
  });
  it("shows an error when there are no action items", () => {
    expectValidationError(
      createRecommendation({ actionItems: [] }),
      "At least one action item is required."
    );
  });
  it("shows an error when an action item is empty", () => {
    expectValidationError(
      createRecommendation({
        actionItems: [{ description: "   ", displayOrder: 1 }],
      }),
      "Action item descriptions cannot be empty."
    );
  });
  it("shows an error when an action item is too long", () => {
    expectValidationError(
      createRecommendation({
        actionItems: [
          {
            description: "x".repeat(MAX_ACTION_ITEM_LENGTH + 1),
            displayOrder: 1,
          },
        ],
      }),
      `Each action item must be ${MAX_ACTION_ITEM_LENGTH} characters or fewer.`
    );
  });
  it("builds payload with only changed recommendation fields", () => {
    const original = createRecommendation();
    const edited = createRecommendation({
      title: "Improve workflows immediately",
      description: "A different description",
      impact: "High Impact",
    });
    expect(
      buildRecommendationPayload(
        edited,
        original,
        "Improve workflows immediately",
        "A different description"
      )
    ).toEqual({
      title: "Improve workflows immediately",
      description: "A different description",
      impact_level: "High Impact",
    });
  });
  it("returns an empty payload when no editable fields changed", () => {
    const original = createRecommendation();
    expect(
      buildRecommendationPayload(
        original,
        original,
        original.title,
        original.description
      )
    ).toEqual({});
  });
  it("returns trimmed local data when no API updates are needed", async () => {
    const updateRecommendationMutation = vi.fn();
    const replaceRecommendationActionItemsMutation = vi.fn();
    const result = await executeRecommendationSaveOperation({
      actionItemsChanged: false,
      editedData: createRecommendation({
        title: "  Improve workflows  ",
        description: "  Refine the current operational process.  ",
      }),
      normalizedActionItems: [
        { description: "Review the current SOP", display_order: 1 },
      ],
      recommendationApiId: "api-rec-1",
      recommendationPayload: {},
      replaceRecommendationActionItemsMutation,
      trimmedDescription: "Refine the current operational process.",
      trimmedTitle: "Improve workflows",
      updateRecommendationMutation,
    });
    expect(result.title).toBe("Improve workflows");
    expect(result.description).toBe("Refine the current operational process.");
    expect(updateRecommendationMutation).not.toHaveBeenCalled();
    expect(replaceRecommendationActionItemsMutation).not.toHaveBeenCalled();
  });
  it("applies updated recommendation and action-item API responses", async () => {
    const updateRecommendationMutation = vi.fn().mockResolvedValue({
      data: {
        id: "api-rec-1",
        title: "Updated recommendation title",
        description: "Updated recommendation description",
        impact_level: "critical",
      },
    });
    const replaceRecommendationActionItemsMutation = vi.fn().mockResolvedValue({
      data: [
        {
          id: "server-item-1",
          recommendation_id: "api-rec-1",
          description: "First server item",
          display_order: 4,
        },
        {
          id: "server-item-2",
          recommendation_id: "api-rec-1",
          description: "Second server item",
          display_order: null,
        },
      ],
    });
    const result = await executeRecommendationSaveOperation({
      actionItemsChanged: true,
      editedData: createRecommendation({ impact: "Critical Impact" }),
      normalizedActionItems: [
        { description: "First server item", display_order: 1 },
        { description: "Second server item", display_order: 2 },
      ],
      recommendationApiId: "api-rec-1",
      recommendationPayload: {
        title: "Updated recommendation title",
        description: "Updated recommendation description",
        impact_level: "Critical Impact",
      },
      replaceRecommendationActionItemsMutation,
      trimmedDescription: "Updated recommendation description",
      trimmedTitle: "Updated recommendation title",
      updateRecommendationMutation,
    });
    expect(updateRecommendationMutation).toHaveBeenCalledWith({
      recommendationId: "api-rec-1",
      payload: {
        title: "Updated recommendation title",
        description: "Updated recommendation description",
        impact_level: "Critical Impact",
      },
    });
    expect(replaceRecommendationActionItemsMutation).toHaveBeenCalledWith({
      recommendationId: "api-rec-1",
      payload: {
        action_items: [
          { description: "First server item", display_order: 1 },
          { description: "Second server item", display_order: 2 },
        ],
      },
    });
    expect(result.title).toBe("Updated recommendation title");
    expect(result.description).toBe("Updated recommendation description");
    expect(result.impact).toBe("Critical Impact");
    expect(result.actionItems).toEqual([
      {
        id: "server-item-1",
        recommendationId: "api-rec-1",
        description: "First server item",
        displayOrder: 4,
      },
      {
        id: "server-item-2",
        recommendationId: "api-rec-1",
        description: "Second server item",
        displayOrder: 2,
      },
    ]);
  });
  it("wraps save promises with toast feedback and returns the same resolution", async () => {
    const saveOperation = Promise.resolve(createRecommendation());
    await expect(persistRecommendationChanges(saveOperation)).resolves.toEqual(
      createRecommendation()
    );
    expect(mockToast.promise).toHaveBeenCalledWith(
      saveOperation,
      expect.objectContaining({
        loading: "Saving recommendation changes...",
        success: "Recommendation updated successfully.",
        error: expect.any(Function),
      })
    );
  });
});
