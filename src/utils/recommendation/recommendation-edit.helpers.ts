import { getErrorMessage } from "@/lib/errors";
import {
  ReplaceRecommendationActionItemsRequest,
  ReplaceRecommendationActionItemsResponse,
  UpdateRecommendationRequest,
  UpdateRecommendationResponse,
} from "@/types/evaluation";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import { mapImpactLevel } from "@/utils/evaluation";
import {
  MAX_ACTION_ITEM_LENGTH,
  MAX_RECOMMENDATION_DESCRIPTION_LENGTH,
  MAX_RECOMMENDATION_TITLE_LENGTH,
  normalizeActionItems,
} from "./recommendation-edit.utils";
import { toast } from "sonner";

interface EditValidationResult {
  normalizedActionItems: Array<{ description: string; display_order: number }>;
  trimmedDescription: string;
  trimmedTitle: string;
}

interface SaveOperationParams {
  actionItemsChanged: boolean;
  editedData: Recommendation;
  normalizedActionItems: Array<{ description: string; display_order: number }>;
  recommendationApiId: string;
  recommendationPayload: UpdateRecommendationRequest;
  replaceRecommendationActionItemsMutation: (input: {
    payload: ReplaceRecommendationActionItemsRequest;
    recommendationId: string;
  }) => Promise<ReplaceRecommendationActionItemsResponse>;
  trimmedDescription: string;
  trimmedTitle: string;
  updateRecommendationMutation: (input: {
    payload: UpdateRecommendationRequest;
    recommendationId: string;
  }) => Promise<UpdateRecommendationResponse>;
}

export function validateEditedRecommendation(
  editedData: Recommendation
): EditValidationResult | null {
  const trimmedTitle = editedData.title.trim();
  const trimmedDescription = editedData.description.trim();
  const normalizedActionItems = normalizeActionItems(editedData.actionItems);
  const hasNoActionItems = normalizedActionItems.length === 0;
  const hasEmptyActionItem = normalizedActionItems.some(
    (actionItem) => actionItem.description.length === 0
  );

  if (!trimmedTitle) {
    toast.error("Recommendation title is required.");
    return null;
  }

  if (!trimmedDescription) {
    toast.error("Recommendation description is required.");
    return null;
  }

  if (trimmedTitle.length > MAX_RECOMMENDATION_TITLE_LENGTH) {
    toast.error(
      `Recommendation title must be ${MAX_RECOMMENDATION_TITLE_LENGTH} characters or fewer.`
    );
    return null;
  }

  if (trimmedDescription.length > MAX_RECOMMENDATION_DESCRIPTION_LENGTH) {
    toast.error(
      `Recommendation description must be ${MAX_RECOMMENDATION_DESCRIPTION_LENGTH} characters or fewer.`
    );
    return null;
  }

  if (hasNoActionItems) {
    toast.error("At least one action item is required.");
    return null;
  }

  if (hasEmptyActionItem) {
    toast.error("Action item descriptions cannot be empty.");
    return null;
  }

  const hasTooLongActionItem = normalizedActionItems.some(
    (actionItem) => actionItem.description.length > MAX_ACTION_ITEM_LENGTH
  );

  if (hasTooLongActionItem) {
    toast.error(
      `Each action item must be ${MAX_ACTION_ITEM_LENGTH} characters or fewer.`
    );
    return null;
  }

  return {
    normalizedActionItems,
    trimmedDescription,
    trimmedTitle,
  };
}

export function buildRecommendationPayload(
  editedData: Recommendation,
  originalRecommendation: Recommendation,
  trimmedTitle: string,
  trimmedDescription: string
): UpdateRecommendationRequest {
  const recommendationPayload: UpdateRecommendationRequest = {};

  if (trimmedTitle !== originalRecommendation.title) {
    recommendationPayload.title = trimmedTitle;
  }

  if (trimmedDescription !== originalRecommendation.description) {
    recommendationPayload.description = trimmedDescription;
  }

  if (editedData.impact !== originalRecommendation.impact) {
    recommendationPayload.impact_level = editedData.impact;
  }

  return recommendationPayload;
}

export async function executeRecommendationSaveOperation({
  actionItemsChanged,
  editedData,
  normalizedActionItems,
  recommendationApiId,
  recommendationPayload,
  replaceRecommendationActionItemsMutation,
  trimmedDescription,
  trimmedTitle,
  updateRecommendationMutation,
}: SaveOperationParams): Promise<Recommendation> {
  let updatedRecommendation: Recommendation = {
    ...editedData,
    title: trimmedTitle,
    description: trimmedDescription,
    actionItems: actionItemsChanged
      ? normalizedActionItems.map((actionItem, index) => ({
          description: actionItem.description,
          displayOrder: index + 1,
        }))
      : editedData.actionItems,
  };

  if (Object.keys(recommendationPayload).length > 0) {
    const recommendationResponse = await updateRecommendationMutation({
      recommendationId: recommendationApiId,
      payload: recommendationPayload,
    });

    updatedRecommendation = {
      ...updatedRecommendation,
      recommendationId: recommendationResponse.data.id,
      title: recommendationResponse.data.title,
      description: recommendationResponse.data.description,
      impact: mapImpactLevel(recommendationResponse.data.impact_level),
    };
  }

  if (actionItemsChanged) {
    const actionItemsPayload: ReplaceRecommendationActionItemsRequest = {
      action_items: normalizedActionItems,
    };

    const actionItemsResponse = await replaceRecommendationActionItemsMutation({
      recommendationId: recommendationApiId,
      payload: actionItemsPayload,
    });

    updatedRecommendation = {
      ...updatedRecommendation,
      actionItems: actionItemsResponse.data.map((actionItem, index) => ({
        id: actionItem.id,
        recommendationId: actionItem.recommendation_id,
        description: actionItem.description,
        displayOrder: actionItem.display_order ?? index + 1,
      })),
    };
  }

  return updatedRecommendation;
}

export async function persistRecommendationChanges(
  saveOperation: Promise<Recommendation>
): Promise<Recommendation> {
  toast.promise(saveOperation, {
    loading: "Saving recommendation changes...",
    success: "Recommendation updated successfully.",
    error: (error) => getErrorMessage(error),
  });

  return saveOperation;
}
