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

describe("useRecommendationsEdit edge cases", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("returns early when validation fails", async () => {
    const recommendation = createRecommendation();
    const recommendations = [recommendation];
    const clonedActionItems = recommendation.actionItems.map((actionItem) => ({
      ...actionItem,
    }));

    mockSanitizeRecommendationForEditing.mockReturnValue(recommendation);
    mockCloneActionItems.mockReturnValue(clonedActionItems);
    mockValidateEditedRecommendation.mockReturnValue(null);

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

    expect(mockValidateEditedRecommendation).toHaveBeenCalledWith(
      recommendation
    );
    expect(mockBuildRecommendationPayload).not.toHaveBeenCalled();
    expect(mockExecuteRecommendationSaveOperation).not.toHaveBeenCalled();
    expect(mockPersistRecommendationChanges).not.toHaveBeenCalled();
    expect(result.current.editingRecommendation).toBe(recommendation.id);
    expect(result.current.editedData).toEqual({
      ...recommendation,
      actionItems: clonedActionItems,
    });
    expect(result.current.isSavingRecommendationId).toBeNull();
  });

  it("exits edit mode without saving when nothing changed", async () => {
    const recommendation = createRecommendation();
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
    mockBuildRecommendationPayload.mockReturnValue({});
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

    expect(mockBuildRecommendationPayload).toHaveBeenCalled();
    expect(mockHaveActionItemsChanged).toHaveBeenCalledWith(
      recommendation.actionItems,
      clonedActionItems
    );
    expect(mockExecuteRecommendationSaveOperation).not.toHaveBeenCalled();
    expect(mockPersistRecommendationChanges).not.toHaveBeenCalled();
    expect(result.current.editingRecommendation).toBeNull();
    expect(result.current.editedData).toBeNull();
    expect(result.current.isSavingRecommendationId).toBeNull();
    expect(mockToastError).not.toHaveBeenCalled();
  });

  it("shows an error when saving changes fails", async () => {
    const recommendation = createRecommendation();
    const recommendations = [recommendation];
    const clonedActionItems = recommendation.actionItems.map((actionItem) => ({
      ...actionItem,
    }));
    const saveError = new Error("save failed");
    const saveOperation = Promise.resolve(recommendation);
    const consoleErrorSpy = vi
      .spyOn(console, "error")
      .mockImplementation(() => undefined);

    mockSanitizeRecommendationForEditing.mockReturnValue(recommendation);
    mockCloneActionItems.mockReturnValue(clonedActionItems);
    mockValidateEditedRecommendation.mockReturnValue({
      normalizedActionItems: [
        { description: "Review the current SOP", display_order: 1 },
      ],
      trimmedDescription: recommendation.description,
      trimmedTitle: "Updated recommendation title",
    });
    mockBuildRecommendationPayload.mockReturnValue({
      title: "Updated recommendation title",
    });
    mockHaveActionItemsChanged.mockReturnValue(false);
    mockExecuteRecommendationSaveOperation.mockReturnValue(saveOperation);
    mockPersistRecommendationChanges.mockRejectedValue(saveError);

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

    expect(mockExecuteRecommendationSaveOperation).toHaveBeenCalledOnce();
    expect(mockPersistRecommendationChanges).toHaveBeenCalledWith(
      saveOperation
    );
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      "Failed to save recommendation changes:",
      saveError
    );
    expect(mockToastError).toHaveBeenCalledWith(
      "Failed to save recommendation changes. Please try again."
    );
    expect(result.current.editingRecommendation).toBe(recommendation.id);
    expect(result.current.editedData).toEqual({
      ...recommendation,
      actionItems: clonedActionItems,
    });
    expect(result.current.isSavingRecommendationId).toBeNull();

    consoleErrorSpy.mockRestore();
  });

  it("syncs local recommendations when the recommendations prop changes", async () => {
    const initialRecommendations = [createRecommendation()];
    const nextRecommendations = [
      createRecommendation({ title: "Updated recommendation title" }),
      createRecommendation({
        id: "rec-2",
        recommendationId: "api-rec-2",
        title: "Second recommendation",
      }),
    ];

    const { result, rerender } = renderHook(
      ({ recommendations }) => useRecommendationsEdit({ recommendations }),
      {
        initialProps: { recommendations: initialRecommendations },
      }
    );

    expect(result.current.localRecommendations).toEqual(initialRecommendations);

    rerender({ recommendations: nextRecommendations });

    await waitFor(() => {
      expect(result.current.localRecommendations).toEqual(nextRecommendations);
    });
  });
});
