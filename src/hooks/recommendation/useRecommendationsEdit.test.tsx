/** @vitest-environment jsdom */
import { act, renderHook, waitFor } from "@testing-library/react";
import { Lightbulb } from "lucide-react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Recommendation } from "@/types/recommendation/recommendation.type";
import { useRecommendationsEdit } from "./useRecommendationsEdit";

const mockUpdateRecommendationMutation = vi.hoisted(() => vi.fn());
const mockReplaceRecommendationActionItemsMutation = vi.hoisted(() => vi.fn());
const mockToastError = vi.hoisted(() => vi.fn());
const mockToastInfo = vi.hoisted(() => vi.fn());
const mockSanitizeRecommendationForEditing = vi.hoisted(() => vi.fn());
const mockCloneActionItems = vi.hoisted(() => vi.fn());
const mockHaveActionItemsChanged = vi.hoisted(() => vi.fn());
const mockValidateEditedRecommendation = vi.hoisted(() => vi.fn());
const mockBuildRecommendationPayload = vi.hoisted(() => vi.fn());
const mockExecuteRecommendationSaveOperation = vi.hoisted(() => vi.fn());
const mockPersistRecommendationChanges = vi.hoisted(() => vi.fn());

vi.mock("@/hooks/evaluation", () => ({
  useUpdateRecommendation: () => ({
    mutateAsync: mockUpdateRecommendationMutation,
  }),
  useReplaceRecommendationActionItems: () => ({
    mutateAsync: mockReplaceRecommendationActionItemsMutation,
  }),
}));

vi.mock("@/utils/recommendation", () => ({
  sanitizeRecommendationForEditing: mockSanitizeRecommendationForEditing,
  cloneActionItems: mockCloneActionItems,
  haveActionItemsChanged: mockHaveActionItemsChanged,
  validateEditedRecommendation: mockValidateEditedRecommendation,
  buildRecommendationPayload: mockBuildRecommendationPayload,
  executeRecommendationSaveOperation: mockExecuteRecommendationSaveOperation,
  persistRecommendationChanges: mockPersistRecommendationChanges,
}));

vi.mock("sonner", () => ({
  toast: {
    error: mockToastError,
    info: mockToastInfo,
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
        description: "Review the current SOP",
        displayOrder: 1,
      },
    ],
    ...overrides,
  };
}

describe("useRecommendationsEdit", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("edits and saves a recommendation successfully", async () => {
    const originalRecommendation = createRecommendation();
    const recommendations = [originalRecommendation];
    const sanitizedRecommendation = createRecommendation();
    const clonedActionItems = [
      {
        id: "item-1",
        recommendationId: "api-rec-1",
        description: "Review the current SOP",
        displayOrder: 1,
      },
    ];
    const editedRecommendation = createRecommendation({
      title: "Updated recommendation title",
      description: "Updated recommendation description",
      actionItems: clonedActionItems,
    });
    const updatedRecommendation = createRecommendation({
      title: "Updated recommendation title",
      description: "Updated recommendation description",
      actionItems: clonedActionItems,
    });
    const onEditSave = vi.fn();
    const stopPropagation = vi.fn();
    const saveOperation = Promise.resolve(updatedRecommendation);

    mockSanitizeRecommendationForEditing.mockReturnValue(
      sanitizedRecommendation
    );
    mockCloneActionItems.mockReturnValue(clonedActionItems);
    mockValidateEditedRecommendation.mockReturnValue({
      normalizedActionItems: [
        { description: "Review the current SOP", display_order: 1 },
      ],
      trimmedDescription: "Updated recommendation description",
      trimmedTitle: "Updated recommendation title",
    });
    mockBuildRecommendationPayload.mockReturnValue({
      title: "Updated recommendation title",
      description: "Updated recommendation description",
    });
    mockHaveActionItemsChanged.mockReturnValue(false);
    mockExecuteRecommendationSaveOperation.mockReturnValue(saveOperation);
    mockPersistRecommendationChanges.mockImplementation(
      async (operation: Promise<Recommendation>) => operation
    );

    const { result } = renderHook(() =>
      useRecommendationsEdit({ recommendations, onEditSave })
    );

    act(() => {
      result.current.handleEditClick(
        { stopPropagation } as unknown as React.MouseEvent,
        originalRecommendation
      );
    });

    expect(stopPropagation).toHaveBeenCalledOnce();
    expect(result.current.editingRecommendation).toBe(
      originalRecommendation.id
    );
    expect(result.current.expandedCard).toBe(originalRecommendation.id);
    expect(result.current.editedData).toEqual({
      ...sanitizedRecommendation,
      actionItems: clonedActionItems,
    });

    act(() => {
      result.current.handleEditedDataChange(editedRecommendation);
    });

    await act(async () => {
      await result.current.handleSaveEdit();
    });

    expect(mockValidateEditedRecommendation).toHaveBeenCalledWith(
      editedRecommendation
    );
    expect(mockBuildRecommendationPayload).toHaveBeenCalledWith(
      editedRecommendation,
      originalRecommendation,
      "Updated recommendation title",
      "Updated recommendation description"
    );
    expect(mockExecuteRecommendationSaveOperation).toHaveBeenCalledWith({
      actionItemsChanged: false,
      editedData: editedRecommendation,
      normalizedActionItems: [
        { description: "Review the current SOP", display_order: 1 },
      ],
      recommendationApiId: "api-rec-1",
      recommendationPayload: {
        title: "Updated recommendation title",
        description: "Updated recommendation description",
      },
      replaceRecommendationActionItemsMutation:
        mockReplaceRecommendationActionItemsMutation,
      trimmedDescription: "Updated recommendation description",
      trimmedTitle: "Updated recommendation title",
      updateRecommendationMutation: mockUpdateRecommendationMutation,
    });

    await waitFor(() => {
      expect(result.current.localRecommendations).toEqual([
        updatedRecommendation,
      ]);
    });

    expect(onEditSave).toHaveBeenCalledWith(updatedRecommendation);
    expect(result.current.editingRecommendation).toBeNull();
    expect(result.current.editedData).toBeNull();
    expect(result.current.isSavingRecommendationId).toBeNull();
    expect(mockToastError).not.toHaveBeenCalled();
  });

  it("shows an error when recommendationId is missing", async () => {
    const recommendation = createRecommendation({ recommendationId: null });
    const recommendations = [recommendation];
    const clonedActionItems = recommendation.actionItems.map((actionItem) => ({
      ...actionItem,
    }));

    mockSanitizeRecommendationForEditing.mockReturnValue(recommendation);
    mockCloneActionItems.mockReturnValue(clonedActionItems);
    mockValidateEditedRecommendation.mockReturnValue({
      normalizedActionItems: [
        { description: "Review the current SOP", display_order: 1 },
      ],
      trimmedDescription: recommendation.description,
      trimmedTitle: recommendation.title,
    });
    mockBuildRecommendationPayload.mockReturnValue({
      title: recommendation.title,
    });
    mockHaveActionItemsChanged.mockReturnValue(false);

    const { result } = renderHook(() =>
      useRecommendationsEdit({ recommendations })
    );

    act(() => {
      result.current.handleEditClick(
        { stopPropagation: vi.fn() } as unknown as React.MouseEvent,
        recommendation
      );
    });

    await act(async () => {
      await result.current.handleSaveEdit();
    });

    expect(mockToastError).toHaveBeenCalledWith(
      "Recommendation ID is unavailable. Please refresh and try again."
    );
    expect(mockExecuteRecommendationSaveOperation).not.toHaveBeenCalled();
    expect(mockPersistRecommendationChanges).not.toHaveBeenCalled();
    expect(result.current.editingRecommendation).toBe(recommendation.id);
    expect(result.current.isSavingRecommendationId).toBeNull();
  });
});
