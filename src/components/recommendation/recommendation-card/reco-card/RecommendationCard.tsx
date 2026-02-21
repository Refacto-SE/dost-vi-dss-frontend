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
import { Edit, Loader2, Save, X } from "lucide-react";
import {
  ImpactColors,
  Recommendation,
  ImpactLevel,
} from "@/types/recommendation/recommendation.type";
import {
  MAX_RECOMMENDATION_DESCRIPTION_LENGTH,
  MAX_RECOMMENDATION_TITLE_LENGTH,
} from "@/utils/recommendation";
import { EditableField } from "@/components/recommendation/recommendation-card/editable-field/EditableField";
import { TooltipButton } from "@/components/recommendation/recommendation-card/tooltip/TooltipButton";
import { ActionItemsSection } from "@/components/recommendation/recommendation-card/action-items/ActionItemsSection";

const IMPACT_OPTIONS: ReadonlyArray<{ label: string; value: ImpactLevel }> = [
  { label: "Critical Impact", value: "Critical Impact" },
  { label: "High Impact", value: "High Impact" },
  { label: "Medium Impact", value: "Medium Impact" },
  { label: "Low Impact", value: "Low Impact" },
];

// Colors based on actual impact level, not section
export const impactColors: ImpactColors = {
  "Critical Impact": "bg-red-100 text-red-800 border-red-300",
  "High Impact": "bg-orange-100 text-orange-800 border-orange-300",
  "Medium Impact": "bg-yellow-100 text-yellow-800 border-yellow-300",
  "Low Impact": "bg-green-100 text-green-800 border-green-300",
};

interface RecommendationHeaderProps {
  recommendation: Recommendation;
  isEditing: boolean;
  isSaving: boolean;
  editedData: Recommendation | null;
  onEditedDataChange: (data: Recommendation) => void;
  onEditClick: (e: React.MouseEvent) => void;
  onCancelEdit: (e: React.MouseEvent) => void;
  onSaveEdit: (e: React.MouseEvent) => Promise<void>;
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
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3 flex-1">
        <div
          className={`w-10 h-10 ${recommendation.bgColor} rounded-lg flex items-center justify-center shrink-0`}
        >
          <Icon className={`w-5 h-5 ${recommendation.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          {isEditing ? (
            <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs">
                  {displayData.category}
                </Badge>
                <Badge
                  variant="secondary"
                  className="text-[11px] font-medium text-primary"
                >
                  Editing
                </Badge>
              </div>

              <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 sm:p-4 space-y-3">
                <EditableField
                  label="Recommendation Title"
                  value={displayData.title}
                  onChange={(value) => updateField("title", value)}
                  maxLength={MAX_RECOMMENDATION_TITLE_LENGTH}
                />
                <EditableField
                  label="Recommendation Description"
                  value={displayData.description}
                  onChange={(value) => updateField("description", value)}
                  type="textarea"
                  rows={3}
                  maxLength={MAX_RECOMMENDATION_DESCRIPTION_LENGTH}
                />
                <EditableField
                  label="Impact Level"
                  value={displayData.impact}
                  onChange={(value) =>
                    updateField("impact", value as Recommendation["impact"])
                  }
                  type="select"
                  options={IMPACT_OPTIONS}
                />

                <div className="flex flex-wrap justify-end gap-2 pt-3 border-t border-primary/15">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-8 px-3 bg-background/80 border-border/70 hover:bg-accent/60"
                    onClick={onCancelEdit}
                    disabled={isSaving}
                  >
                    <X className="w-3.5 h-3.5" />
                    Cancel
                  </Button>

                  <Button
                    size="sm"
                    variant="default"
                    className="h-8 px-3"
                    onClick={handleSaveEdit}
                    disabled={isSaving}
                  >
                    {isSaving ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5" />
                        Save Changes
                      </>
                    )}
                  </Button>
                </div>
              </div>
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
                  {displayData.impact}
                </Badge>
              </div>
              <CardTitle className="text-lg break-words line-clamp-2">
                {displayData.title}
              </CardTitle>
              <CardDescription className="mt-1 break-words">
                {displayData.description}
              </CardDescription>
            </>
          )}
        </div>
      </div>
      {!isEditing && (
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <TooltipButton
            tooltip="Edit this recommendation"
            onClick={onEditClick}
            className="h-8 w-8 p-0"
          >
            <Edit className="w-4 h-4 text-primary" />
          </TooltipButton>
        </div>
      )}
    </div>
  );
}

interface RecommendationCardProps {
  recommendation: Recommendation;
  isExpanded: boolean;
  isEditing: boolean;
  isSaving: boolean;
  onToggleExpand: () => void;
  onEditClick: (e: React.MouseEvent) => void;
  onCancelEdit: (e: React.MouseEvent) => void;
  onSaveEdit: (e: React.MouseEvent) => Promise<void>;
  editedData: Recommendation | null;
  onEditedDataChange: (data: Recommendation) => void;
}

export function RecommendationCard({
  recommendation,
  isExpanded,
  isEditing,
  isSaving,
  onToggleExpand,
  onEditClick,
  onCancelEdit,
  onSaveEdit,
  editedData,
  onEditedDataChange,
}: RecommendationCardProps) {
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
          onSaveEdit={onSaveEdit}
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
