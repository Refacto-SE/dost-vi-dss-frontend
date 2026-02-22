import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import { ActionItemsSection } from "@/components/recommendation/recommendation-card";
import { RecommendationCardHeader } from "./RecommendationCardHeader";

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
        <RecommendationCardHeader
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
