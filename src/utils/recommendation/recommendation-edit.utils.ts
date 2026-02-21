import {
  Recommendation,
  RecommendationActionItem,
} from "@/types/recommendation/recommendation.type";

export const MAX_RECOMMENDATION_TITLE_LENGTH = 120;
export const MAX_RECOMMENDATION_DESCRIPTION_LENGTH = 500;
export const MAX_ACTION_ITEM_LENGTH = 180;

export function sanitizeRecommendationForEditing(
  recommendation: Recommendation
): Recommendation {
  return {
    ...recommendation,
    actionItems: recommendation.actionItems.map((actionItem) => ({
      ...actionItem,
    })),
  };
}

export function cloneActionItems(
  actionItems: RecommendationActionItem[]
): RecommendationActionItem[] {
  return actionItems.map((actionItem) => ({ ...actionItem }));
}

export function normalizeActionItems(actionItems: RecommendationActionItem[]) {
  return actionItems.map((actionItem, index) => ({
    description: actionItem.description.trim(),
    display_order: index + 1,
  }));
}

export function haveActionItemsChanged(
  previousActionItems: RecommendationActionItem[],
  nextActionItems: RecommendationActionItem[]
): boolean {
  const previous = normalizeActionItems(previousActionItems);
  const next = normalizeActionItems(nextActionItems);

  if (previous.length !== next.length) return true;

  return previous.some(
    (actionItem, index) =>
      actionItem.description !== next[index]?.description ||
      actionItem.display_order !== next[index]?.display_order
  );
}
