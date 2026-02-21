import React, { useState } from "react";
import {
  useReplaceRecommendationActionItems,
  useUpdateRecommendation,
} from "@/hooks/evaluation";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import {
  cloneActionItems,
  haveActionItemsChanged,
  sanitizeRecommendationForEditing,
} from "@/utils/recommendation";
import { toast } from "sonner";
import {
  buildRecommendationPayload,
  executeRecommendationSaveOperation,
  persistRecommendationChanges,
  validateEditedRecommendation,
} from "@/utils/recommendation";

interface UseRecommendationsEditProps {
  recommendations: Recommendation[];
  onEditSave?: (updatedRecommendation: Recommendation) => void;
}

export function useRecommendationsEdit({
  recommendations,
  onEditSave,
}: UseRecommendationsEditProps) {
  const [localRecommendations, setLocalRecommendations] =
    useState<Recommendation[]>(recommendations);
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [editingRecommendation, setEditingRecommendation] = useState<
    string | null
  >(null);
  const [editedData, setEditedData] = useState<Recommendation | null>(null);
  const [isSavingRecommendationId, setIsSavingRecommendationId] = useState<
    string | null
  >(null);
  const { mutateAsync: updateRecommendationMutation } =
    useUpdateRecommendation();
  const { mutateAsync: replaceRecommendationActionItemsMutation } =
    useReplaceRecommendationActionItems();

  React.useEffect(() => {
    setLocalRecommendations(recommendations);
  }, [recommendations]);

  const handleToggleExpand = (id: string) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const handleEditClick = (
    e: React.MouseEvent,
    recommendation: Recommendation
  ) => {
    e.stopPropagation();
    setEditingRecommendation(recommendation.id);
    const sanitizedRecommendation =
      sanitizeRecommendationForEditing(recommendation);
    setEditedData({
      ...sanitizedRecommendation,
      actionItems: cloneActionItems(sanitizedRecommendation.actionItems),
    });
    setExpandedCard(recommendation.id);
  };

  const handleCancelEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingRecommendation(null);
    setEditedData(null);
  };

  const handleEditedDataChange = (data: Recommendation) => {
    setEditedData(data);
  };

  const handleSaveEdit = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!editedData) return;

    const originalRecommendation = localRecommendations.find(
      (recommendation) => recommendation.id === editedData.id
    );
    if (!originalRecommendation) return;

    const validationResult = validateEditedRecommendation(editedData);
    if (!validationResult) return;

    const { normalizedActionItems, trimmedDescription, trimmedTitle } =
      validationResult;
    const recommendationPayload = buildRecommendationPayload(
      editedData,
      originalRecommendation,
      trimmedTitle,
      trimmedDescription
    );
    const actionItemsChanged = haveActionItemsChanged(
      originalRecommendation.actionItems,
      editedData.actionItems
    );
    const recommendationApiId = editedData.recommendationId;

    if (
      Object.keys(recommendationPayload).length === 0 &&
      !actionItemsChanged
    ) {
      setEditingRecommendation(null);
      setEditedData(null);
      return;
    }

    if (!recommendationApiId) {
      toast.error(
        "Recommendation ID is unavailable. Please refresh and try again."
      );
      return;
    }

    setIsSavingRecommendationId(editedData.id);

    const saveOperation = executeRecommendationSaveOperation({
      actionItemsChanged,
      editedData,
      normalizedActionItems,
      recommendationApiId,
      recommendationPayload,
      replaceRecommendationActionItemsMutation,
      trimmedDescription,
      trimmedTitle,
      updateRecommendationMutation,
    });

    try {
      const updatedRecommendation =
        await persistRecommendationChanges(saveOperation);

      setLocalRecommendations((previousRecommendations) =>
        previousRecommendations.map((recommendation) =>
          recommendation.id === updatedRecommendation.id
            ? updatedRecommendation
            : recommendation
        )
      );

      if (onEditSave) {
        onEditSave(updatedRecommendation);
      }

      setEditingRecommendation(null);
      setEditedData(null);
    } catch (error) {
      console.error("Failed to save recommendation changes:", error);
      toast.error("Failed to save recommendation changes. Please try again.");
    } finally {
      setIsSavingRecommendationId(null);
    }
  };

  return {
    editedData,
    editingRecommendation,
    expandedCard,
    handleCancelEdit,
    handleEditClick,
    handleEditedDataChange,
    handleSaveEdit,
    handleToggleExpand,
    isSavingRecommendationId,
    localRecommendations,
  };
}
