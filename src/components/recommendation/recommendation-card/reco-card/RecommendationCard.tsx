import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Save, X } from "lucide-react";
import {
  ImpactColors,
  Recommendation,
} from "@/types/recommendation/recommendation.type";
import { toast } from "sonner";
import { EditableField } from "@/components/recommendation/recommendation-card/editable-field/EditableField";
import { TooltipButton } from "@/components/recommendation/recommendation-card/tooltip/TooltipButton";
import { ActionItemsSection } from "@/components/recommendation/recommendation-card/action-items/ActionItemsSection";

export const IMPACT_OPTIONS = [
  "Low",
  "Medium",
  "High",
  "Critical",
  "Urgent",
  "Emergency",
  "Consideration",
] as const;

export const impactColors: ImpactColors = {
  High: "bg-destructive/10 text-destructive border-destructive/30",
  Critical: "bg-destructive/10 text-destructive border-destructive/30",
  Urgent: "bg-orange-100 text-orange-700 border-orange-200",
  Medium: "bg-accent/20 text-yellow-800 border-accent/40",
  Low: "bg-green-100 text-green-700 border-green-200",
  Consideration: "bg-gray-100 text-gray-700 border-gray-200",
  Emergency: "bg-destructive/10 text-destructive border-destructive/30",
};

interface RecommendationHeaderProps {
  recommendation: Recommendation;
  isEditing: boolean;
  isSaving: boolean;
  editedData: Recommendation | null;
  onEditedDataChange: (data: Recommendation) => void;
  onEditClick: (e: React.MouseEvent) => void;
  onCancelEdit: (e: React.MouseEvent) => void;
  onSaveEdit: (e: React.MouseEvent) => void;
}

function RecommendationHeader({
  recommendation,
  isEditing,
  isSaving,
  editedData,
  onEditedDataChange,
  onEditClick,
  onCancelEdit,
  onSaveEdit,
}: RecommendationHeaderProps) {
  const displayData = isEditing && editedData ? editedData : recommendation;
  const Icon = recommendation.icon;

  const handleSaveEdit = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSaving) return;
    onSaveEdit(e);
  };

  const updateField = (
    field: keyof Recommendation,
    value: string | Recommendation["impact"]
  ) => {
    if (!editedData) return;
    onEditedDataChange({ ...editedData, [field]: value });
  };

  return (
    <div className="flex items-start justify-between">
      <div className="flex items-start gap-3 flex-1">
        <div
          className={`w-10 h-10 ${recommendation.bgColor} rounded-lg flex items-center justify-center shrink-0`}
        >
          <Icon className={`w-5 h-5 ${recommendation.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
              <EditableField
                label="Category"
                value={displayData.category}
                onChange={(value) => updateField("category", value)}
              />
              <EditableField
                label="Title"
                value={displayData.title}
                onChange={(value) => updateField("title", value)}
                inputClassName="h-9"
              />
              <EditableField
                label="Description"
                value={displayData.description}
                onChange={(value) => updateField("description", value)}
                type="textarea"
              />
              <EditableField
                label="Impact"
                value={displayData.impact}
                onChange={(value) =>
                  updateField("impact", value as Recommendation["impact"])
                }
                type="select"
                options={IMPACT_OPTIONS}
              />
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="outline" className="text-xs">
                  {displayData.category}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs ${impactColors[displayData.impact]}`}
                >
                  {displayData.impact} Impact
                </Badge>
              </div>
              <CardTitle className="text-lg">{displayData.title}</CardTitle>
              <CardDescription className="mt-1">
                {displayData.description}
              </CardDescription>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0 ml-2">
        {isEditing ? (
          <div className="flex gap-1" onClick={(e) => e.stopPropagation()}>
            {isSaving ? (
              <Button
                size="sm"
                variant="default"
                className="h-8 px-2 bg-green-600 hover:bg-green-700 opacity-80"
                disabled
              >
                <Save className="w-3.5 h-3.5 mr-1" />
                Saving...
              </Button>
            ) : (
              <TooltipButton
                tooltip="Save changes and retrain AI model"
                onClick={handleSaveEdit}
                variant="default"
                className="h-8 px-2 bg-green-600 hover:bg-green-700"
              >
                <Save className="w-3.5 h-3.5 mr-1" />
                Save
              </TooltipButton>
            )}
            <Button
              size="sm"
              variant="outline"
              className="h-8 px-2"
              onClick={onCancelEdit}
              disabled={isSaving}
            >
              <X className="w-3.5 h-3.5 mr-1" />
              Cancel
            </Button>
          </div>
        ) : (
          <TooltipButton
            tooltip="Edit this recommendation"
            onClick={onEditClick}
            className="h-8 w-8 p-0"
          >
            <Edit className="w-4 h-4 text-primary" />
          </TooltipButton>
        )}
      </div>
    </div>
  );
}

interface RecommendationCardProps {
  recommendation: Recommendation;
  isExpanded: boolean;
  isEditing: boolean;
  onToggleExpand: () => void;
  onEditClick: (e: React.MouseEvent) => void;
  onCancelEdit: (e: React.MouseEvent) => void;
  onSaveEdit?: (e: React.MouseEvent) => void;
  editedData: Recommendation | null;
  onEditedDataChange: (data: Recommendation) => void;
}

export function RecommendationCard({
  recommendation,
  isExpanded,
  isEditing,
  onToggleExpand,
  onEditClick,
  onCancelEdit,
  onSaveEdit = () => {},
  editedData,
  onEditedDataChange,
}: RecommendationCardProps) {
  const [isSaving, setIsSaving] = React.useState(false);

  React.useEffect(() => {
    if (!isEditing) setIsSaving(false);
  }, [isEditing]);

  const handleSaveEdit = async (e: React.MouseEvent) => {
    if (isSaving) return;
    setIsSaving(true);

    const savePromise = new Promise<void>((resolve) =>
      setTimeout(resolve, 1500)
    );

    toast.promise(savePromise, {
      loading: "Saving corrections and retraining AI model...",
      success: () => {
        onSaveEdit(e);
        return "Changes saved! The AI model will be retrained with your expert corrections.";
      },
      error: "Error saving changes",
    });

    try {
      await savePromise;
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Card
      className={`transition-all duration-200 hover:shadow-md ${
        isExpanded ? "ring-2 ring-primary/20" : ""
      } ${isEditing ? "ring-2 ring-accent" : "cursor-pointer"} relative`}
      onClick={() => !isEditing && !isSaving && onToggleExpand()}
    >
      {isSaving && (
        <div className="absolute inset-0 z-10 rounded-lg bg-white/70 backdrop-blur-sm flex items-center justify-center">
          <div className="text-sm font-medium text-gray-700">
            Saving changes...
          </div>
        </div>
      )}
      <CardHeader className="pb-3">
        <RecommendationHeader
          recommendation={recommendation}
          isEditing={isEditing}
          isSaving={isSaving}
          editedData={editedData}
          onEditedDataChange={onEditedDataChange}
          onEditClick={onEditClick}
          onCancelEdit={onCancelEdit}
          onSaveEdit={handleSaveEdit}
        />
      </CardHeader>

      {isExpanded && (
        <CardContent
          className="pt-0"
          onClick={(e) => isEditing && e.stopPropagation()}
        >
          <ActionItemsSection
            recommendation={recommendation}
            isEditing={isEditing}
            editedData={editedData}
            onEditedDataChange={onEditedDataChange}
          />
        </CardContent>
      )}
    </Card>
  );
}
