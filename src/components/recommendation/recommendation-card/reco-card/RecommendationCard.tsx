import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Loader2, Save, X } from "lucide-react";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import { ActionItemsSection } from "@/components/recommendation/recommendation-card";
import { RecommendationCardHeader } from "./RecommendationCardHeader";
import { EditableField } from "@/components/recommendation/recommendation-card/editable-field/EditableField";
import {
  MAX_RECOMMENDATION_DESCRIPTION_LENGTH,
  MAX_RECOMMENDATION_TITLE_LENGTH,
} from "@/utils/recommendation";

const IMPACT_OPTIONS = [
  { label: "Critical Impact", value: "Critical Impact" },
  { label: "High Impact", value: "High Impact" },
  { label: "Medium Impact", value: "Medium Impact" },
  { label: "Low Impact", value: "Low Impact" },
] as const;

interface RecommendationCardProps {
  recommendation: Recommendation;
  isExpanded: boolean;
  isEditing: boolean;
  isSaving: boolean;
  onToggleExpand: () => void;
  onEditClick: (e: React.MouseEvent) => void;
  onCancelEdit: () => void;
  onSaveEdit: () => Promise<void>;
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
  const displayData = isEditing && editedData ? editedData : recommendation;

  const updateField = (
    field: keyof Recommendation,
    value: string | Recommendation["impact"]
  ) => {
    if (!editedData) return;
    onEditedDataChange({ ...editedData, [field]: value });
  };

  return (
    <Card
      className={`tour-reco-card min-w-0 max-w-full overflow-x-hidden border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm transition-all duration-200 hover:shadow-md ${
        isExpanded ? "ring-2 ring-primary/20" : ""
      } ${isEditing ? "ring-2 ring-accent" : "cursor-pointer"}`}
      onClick={() => !isEditing && !isSaving && onToggleExpand()}
    >
      <CardHeader className="min-w-0 max-w-full pb-2">
        <RecommendationCardHeader
          recommendation={recommendation}
          isEditing={isEditing}
          editedData={editedData}
          onEditClick={onEditClick}
        />
      </CardHeader>

      {isExpanded && (
        <CardContent
          className="pt-1"
          onClick={(e) => isEditing && e.stopPropagation()}
        >
          {isEditing && (
            <div className="rounded-lg border border-primary/20 bg-primary/5 p-3 sm:p-4 mb-5">
              <div className="grid gap-2.5">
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
                  rows={2}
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
              </div>
            </div>
          )}

          <ActionItemsSection
            recommendation={recommendation}
            isEditing={isEditing}
            editedData={editedData}
            onEditedDataChange={onEditedDataChange}
          />

          {isEditing && (
            <>
              <Separator className="my-5" />
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-11 min-h-11 w-full min-w-0 px-3 cursor-pointer touch-manipulation sm:h-8 sm:min-h-0 sm:min-w-24 sm:w-auto"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCancelEdit();
                  }}
                  disabled={isSaving}
                >
                  <X className="w-3.5 h-3.5" />
                  Cancel
                </Button>
                <Button
                  size="sm"
                  variant="default"
                  className="h-11 min-h-11 w-full min-w-0 px-3 cursor-pointer touch-manipulation sm:h-8 sm:min-h-0 sm:min-w-28 sm:w-auto"
                  onClick={async (e) => {
                    e.stopPropagation();
                    if (isSaving) return;
                    await onSaveEdit();
                  }}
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
            </>
          )}
        </CardContent>
      )}
    </Card>
  );
}
