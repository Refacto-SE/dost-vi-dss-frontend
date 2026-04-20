import { Target, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Recommendation,
  RecommendationActionItem,
} from "@/types/recommendation/recommendation.type";
import { MAX_ACTION_ITEM_LENGTH } from "@/utils/recommendation";

interface ActionItemProps {
  actionItem: RecommendationActionItem;
  index: number;
  isEditing: boolean;
  onChange?: (index: number, value: string) => void;
  onRemove?: (index: number) => void;
}

function ActionItem({
  actionItem,
  index,
  isEditing,
  onChange,
  onRemove,
}: ActionItemProps) {
  if (isEditing) {
    return (
      <div className="space-y-1 min-w-0">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <Input
            value={actionItem.description}
            onChange={(e) => onChange?.(index, e.target.value)}
            maxLength={MAX_ACTION_ITEM_LENGTH}
            className="min-w-0 w-full flex-1 text-sm touch-manipulation min-h-11 sm:min-h-9"
            placeholder="Action item..."
          />
          <Button
            size="sm"
            variant="ghost"
            className="h-11 w-11 shrink-0 self-end p-0 text-red-600 hover:text-red-700 hover:bg-red-50 touch-manipulation sm:h-9 sm:w-9 sm:self-auto"
            onClick={() => onRemove?.(index)}
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-[11px] text-muted-foreground text-right">
          {actionItem.description.length}/{MAX_ACTION_ITEM_LENGTH}
        </p>
      </div>
    );
  }
  return (
    <li className="flex items-start gap-2 text-sm">
      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
      <span className="wrap-break-word line-clamp-2">
        {actionItem.description}
      </span>
    </li>
  );
}

interface ActionItemsSectionProps {
  recommendation: Recommendation;
  isEditing: boolean;
  editedData: Recommendation | null;
  onEditedDataChange: (data: Recommendation) => void;
}

export function ActionItemsSection({
  recommendation,
  isEditing,
  editedData,
  onEditedDataChange,
}: ActionItemsSectionProps) {
  const displayData = isEditing && editedData ? editedData : recommendation;

  const withDisplayOrder = (
    actionItems: RecommendationActionItem[]
  ): RecommendationActionItem[] =>
    actionItems.map((actionItem, index) => ({
      ...actionItem,
      displayOrder: index + 1,
    }));

  const handleDetailChange = (index: number, value: string) => {
    if (!editedData) return;
    const nextValue = value.slice(0, MAX_ACTION_ITEM_LENGTH);
    const updatedActionItems = editedData.actionItems.map(
      (actionItem, itemIndex) =>
        itemIndex === index
          ? { ...actionItem, description: nextValue }
          : actionItem
    );
    onEditedDataChange({
      ...editedData,
      actionItems: withDisplayOrder(updatedActionItems),
    });
  };

  const handleAddDetail = () => {
    if (!editedData) return;
    onEditedDataChange({
      ...editedData,
      actionItems: [
        ...editedData.actionItems,
        {
          description: "",
          displayOrder: editedData.actionItems.length + 1,
        },
      ],
    });
  };

  const handleRemoveDetail = (index: number) => {
    if (!editedData) return;
    const updatedActionItems = editedData.actionItems.filter(
      (_, itemIndex) => itemIndex !== index
    );
    onEditedDataChange({
      ...editedData,
      actionItems: withDisplayOrder(updatedActionItems),
    });
  };

  return (
    <div className={`border-t pt-4 min-w-0 ${recommendation.borderColor}`}>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-2 mb-3 min-w-0">
        <h4 className="font-medium flex flex-wrap items-center gap-2 min-w-0">
          <Target className="w-4 h-4 shrink-0" />
          Detailed Action Items
        </h4>
        {isEditing && (
          <span className="text-[11px] text-muted-foreground shrink-0">
            At least one item is required
          </span>
        )}
      </div>
      {isEditing ? (
        <div className="space-y-2">
          {displayData.actionItems.length === 0 && (
            <div className="rounded-md border border-dashed px-3 py-4 text-xs text-muted-foreground text-center">
              No action items yet. Add one to continue.
            </div>
          )}
          {displayData.actionItems.map((actionItem, index) => (
            <ActionItem
              key={`${actionItem.id ?? "new"}-${index}`}
              actionItem={actionItem}
              index={index}
              isEditing
              onChange={handleDetailChange}
              onRemove={handleRemoveDetail}
            />
          ))}
          <Button
            size="sm"
            variant="outline"
            className="w-full mt-2 min-h-11 touch-manipulation sm:min-h-9"
            onClick={handleAddDetail}
          >
            + Add Action Item
          </Button>
        </div>
      ) : (
        <ul className="space-y-2">
          {displayData.actionItems.map((actionItem, index) => (
            <ActionItem
              key={`${actionItem.id ?? "item"}-${index}`}
              actionItem={actionItem}
              index={index}
              isEditing={false}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
