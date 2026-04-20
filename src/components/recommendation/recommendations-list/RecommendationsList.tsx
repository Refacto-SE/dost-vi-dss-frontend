import React from "react";
import { RecommendationCard } from "@/components/recommendation/recommendation-card";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import { useRecommendationsEdit } from "@/hooks/recommendation";

interface RecommendationsListProps {
  recommendations: Recommendation[];
  onEditSave?: (updatedRecommendation: Recommendation) => void;
}

export function RecommendationsList({
  recommendations,
  onEditSave,
}: RecommendationsListProps) {
  const {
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
  } = useRecommendationsEdit({ recommendations, onEditSave });

  return (
    <div className="space-y-4 min-w-0">
      {localRecommendations.map((recommendation) => {
        const isEditing = editingRecommendation === recommendation.id;
        const isExpanded = expandedCard === recommendation.id;

        return (
          <RecommendationCard
            key={recommendation.id}
            recommendation={recommendation}
            isExpanded={isExpanded}
            isEditing={isEditing}
            isSaving={isSavingRecommendationId === recommendation.id}
            onToggleExpand={() => handleToggleExpand(recommendation.id)}
            onEditClick={(e) => handleEditClick(e, recommendation)}
            onCancelEdit={handleCancelEdit}
            onSaveEdit={handleSaveEdit}
            editedData={isEditing ? editedData : null}
            onEditedDataChange={handleEditedDataChange}
          />
        );
      })}
    </div>
  );
}
