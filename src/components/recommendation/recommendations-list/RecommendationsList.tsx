import React, { useState, useEffect } from "react";
import { RecommendationCard } from "../recommendation-card";
import { Recommendation } from "@/types/recommendation/recommendation.type";

interface RecommendationsListProps {
  recommendations: Recommendation[];
  onEditSave?: (updatedRecommendation: Recommendation) => void;
}

export function RecommendationsList({
  recommendations,
  onEditSave,
}: RecommendationsListProps) {
  const [localRecommendations, setLocalRecommendations] =
    useState<Recommendation[]>(recommendations);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [editingRecommendation, setEditingRecommendation] = useState<
    number | null
  >(null);
  const [editedData, setEditedData] = useState<Recommendation | null>(null);

  // Sync with prop changes (e.g., when project selection changes)
  useEffect(() => {
    setLocalRecommendations(recommendations);
  }, [recommendations]);

  const handleToggleExpand = (id: number) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const handleEditClick = (
    e: React.MouseEvent,
    recommendation: Recommendation
  ) => {
    e.stopPropagation();
    setEditingRecommendation(recommendation.id);
    setEditedData({ ...recommendation });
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

  const handleSaveEdit = async () => {
    if (editedData) {
      // Update the local recommendations state
      const index = localRecommendations.findIndex(
        (r) => r.id === editedData.id
      );
      if (index !== -1) {
        const updated = [...localRecommendations];
        updated[index] = editedData;
        setLocalRecommendations(updated);
      }
      if (onEditSave) {
        onEditSave(editedData);
      }
    }
    setEditingRecommendation(null);
    setEditedData(null);
  };

  return (
    <div className="space-y-4">
      {localRecommendations.map((recommendation) => {
        const isEditing = editingRecommendation === recommendation.id;
        const isExpanded = expandedCard === recommendation.id;

        return (
          <RecommendationCard
            key={recommendation.id}
            recommendation={recommendation}
            isExpanded={isExpanded}
            isEditing={isEditing}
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
