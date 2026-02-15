import { Target, CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Recommendation } from "@/types/recommendation/recommendation.type";

interface ActionItemProps {
  detail: string;
  index: number;
  isEditing: boolean;
  onChange?: (index: number, value: string) => void;
  onRemove?: (index: number) => void;
}

function ActionItem({
  detail,
  index,
  isEditing,
  onChange,
  onRemove,
}: ActionItemProps) {
  if (isEditing) {
    return (
      <div className="flex items-start gap-2">
        <Input
          value={detail}
          onChange={(e) => onChange?.(index, e.target.value)}
          className="flex-1 text-sm"
          placeholder="Action item..."
        />
        <Button
          size="sm"
          variant="ghost"
          className="h-9 w-9 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={() => onRemove?.(index)}
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    );
  }
  return (
    <li className="flex items-start gap-2 text-sm">
      <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
      <span>{detail}</span>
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

  const handleDetailChange = (index: number, value: string) => {
    if (!editedData || !editedData.details) return;
    const newDetails = [...editedData.details];
    newDetails[index] = value;
    onEditedDataChange({ ...editedData, details: newDetails });
  };

  const handleAddDetail = () => {
    if (!editedData || !editedData.details) return;
    onEditedDataChange({ ...editedData, details: [...editedData.details, ""] });
  };

  const handleRemoveDetail = (index: number) => {
    if (!editedData || !editedData.details) return;
    const newDetails = editedData.details.filter((_, i) => i !== index);
    onEditedDataChange({ ...editedData, details: newDetails });
  };

  return (
    <div className={`border-t pt-4 ${recommendation.borderColor}`}>
      <h4 className="font-medium mb-3 flex items-center gap-2">
        <Target className="w-4 h-4" />
        Detailed Action Items
      </h4>
      {isEditing ? (
        <div className="space-y-2">
          {displayData.details?.map((detail: string, index: number) => (
            <ActionItem
              key={index}
              detail={detail}
              index={index}
              isEditing
              onChange={handleDetailChange}
              onRemove={handleRemoveDetail}
            />
          ))}
          <Button
            size="sm"
            variant="outline"
            className="w-full mt-2"
            onClick={handleAddDetail}
          >
            + Add Action Item
          </Button>
        </div>
      ) : (
        <ul className="space-y-2">
          {displayData.details?.map((detail: string, index: number) => (
            <ActionItem
              key={index}
              detail={detail}
              index={index}
              isEditing={false}
            />
          ))}
        </ul>
      )}
    </div>
  );
}
