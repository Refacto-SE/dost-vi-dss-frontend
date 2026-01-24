import React from "react";
import { Badge } from "@/components/ui/badge";
import { Recommendation } from "@/types/recommendation/recommendation.type";
import {
  LabelWithTooltip,
  LabeledCheckbox,
} from "@/components/recommendation/recommendation-feedback/feedback-controls/FeedbackControls";
import { FEEDBACK_CATEGORIES } from "@/constant/feedback/feedback.constants";

interface FeedbackSelectionProps {
  recommendations: Recommendation[];
  selectedRecommendationIds: number[];
  onToggleRecommendation: (id: number) => void;

  selectedCategoryIds: string[];
  otherCategoryText: string;
  onToggleCategory: (categoryId: string) => void;
  onChangeOtherText: (value: string) => void;
}

function getCategoryLabel(
  categoryId: string,
  otherCategoryText: string
): string {
  if (categoryId === "others") {
    return otherCategoryText || "Others";
  }
  const category = FEEDBACK_CATEGORIES.find((cat) => cat.id === categoryId);
  return category?.label || categoryId;
}

export function FeedbackSelection({
  recommendations,
  selectedRecommendationIds,
  onToggleRecommendation,
  selectedCategoryIds,
  otherCategoryText,
  onToggleCategory,
  onChangeOtherText,
}: FeedbackSelectionProps) {
  const isOthersSelected = selectedCategoryIds.includes("others");

  return (
    <div className="space-y-4">
      {/* Select Recommendations */}
      <div className="space-y-3">
        <LabelWithTooltip
          label="Select Recommendation(s) to Improve"
          tooltip="Select which recommendations need correction or improvement based on your expert evaluation."
          required
        />
        <p className="text-xs text-gray-500">
          Check all that apply (at least one required)
        </p>

        <div className="space-y-2 p-4 bg-gray-50 rounded-md border border-gray-200 max-h-60 overflow-y-auto">
          {recommendations.map((rec) => (
            <LabeledCheckbox
              key={rec.id}
              id={`rec-${rec.id}`}
              checked={selectedRecommendationIds.includes(rec.id)}
              onCheckedChange={() => onToggleRecommendation(rec.id)}
              label={
                <>
                  <span className="font-medium">{rec.category}:</span>{" "}
                  {rec.title}
                </>
              }
            />
          ))}
        </div>

        {selectedRecommendationIds.length > 0 && (
          <p className="text-xs text-gray-600">
            Selected {selectedRecommendationIds.length} recommendation(s)
          </p>
        )}
      </div>

      {/* Feedback Categories */}
      <div className="space-y-3">
        <LabelWithTooltip
          label="Type of Issue/Improvement"
          tooltip="Specify what aspects of the recommendations need improvement. This helps the AI learn from your expertise."
          required
        />
        <p className="text-xs text-gray-500">
          Select all that apply (at least one required)
        </p>

        <div className="space-y-2 p-4 bg-gray-50 rounded-md border border-gray-200">
          {FEEDBACK_CATEGORIES.map((cat) => (
            <LabeledCheckbox
              key={cat.id}
              id={`cat-${cat.id}`}
              checked={selectedCategoryIds.includes(cat.id)}
              onCheckedChange={() => onToggleCategory(cat.id)}
              label={cat.label}
            />
          ))}

          <div className="space-y-2">
            <LabeledCheckbox
              id="cat-others"
              checked={isOthersSelected}
              onCheckedChange={() => onToggleCategory("others")}
              label={
                <span className="font-medium">Others (please specify):</span>
              }
            />
            {isOthersSelected && (
              <input
                type="text"
                placeholder="Specify other issue type..."
                value={otherCategoryText}
                onChange={(e) => onChangeOtherText(e.target.value)}
                className="w-full ml-6 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            )}
          </div>
        </div>

        {selectedCategoryIds.length > 0 && (
          <div className="flex flex-wrap gap-2">
            <span className="text-xs text-gray-600">Selected:</span>
            {selectedCategoryIds.map((cat) => (
              <Badge key={cat} variant="secondary" className="text-xs">
                {getCategoryLabel(cat, otherCategoryText)}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
