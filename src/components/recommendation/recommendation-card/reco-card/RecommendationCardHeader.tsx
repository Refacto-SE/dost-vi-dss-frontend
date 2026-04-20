import React from "react";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Edit } from "lucide-react";
import {
  ImpactColors,
  Recommendation,
} from "@/types/recommendation/recommendation.type";
import { TooltipButton } from "@/components/recommendation/recommendation-card/tooltip/TooltipButton";

const impactColors: ImpactColors = {
  "Critical Impact": "bg-red-100 text-red-800 border-red-300",
  "High Impact": "bg-orange-100 text-orange-800 border-orange-300",
  "Medium Impact": "bg-yellow-100 text-yellow-800 border-yellow-300",
  "Low Impact": "bg-green-100 text-green-800 border-green-300",
};

interface RecommendationHeaderProps {
  recommendation: Recommendation;
  isEditing: boolean;
  editedData: Recommendation | null;
  onEditClick: (e: React.MouseEvent) => void;
}

export function RecommendationCardHeader({
  recommendation,
  isEditing,
  editedData,
  onEditClick,
}: RecommendationHeaderProps) {
  const displayData = isEditing && editedData ? editedData : recommendation;
  const Icon = recommendation.icon;

  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-start gap-3 flex-1">
        <div
          className={`w-10 h-10 ${recommendation.bgColor} rounded-lg flex items-center justify-center shrink-0`}
        >
          <Icon className={`w-5 h-5 ${recommendation.color}`} />
        </div>
        <div className="flex-1 min-w-0">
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
            {isEditing && (
              <Badge
                variant="secondary"
                className="text-[11px] font-medium text-primary"
              >
                Editing
              </Badge>
            )}
          </div>
          {isEditing ? (
            <CardDescription className="text-xs text-muted-foreground">
              Update recommendation details below.
            </CardDescription>
          ) : (
            <>
              <CardTitle className="text-lg wrap-break-word line-clamp-2">
                {displayData.title}
              </CardTitle>
              <CardDescription className="mt-1 wrap-break-word">
                {displayData.description}
              </CardDescription>
            </>
          )}
        </div>
      </div>
      {!isEditing && (
        <div className="tour-reco-edit flex items-center gap-2 shrink-0 ml-2">
          <TooltipButton
            tooltip="Edit this recommendation"
            onClick={onEditClick}
            className="h-8 w-8 p-0 cursor-pointer"
          >
            <Edit className="w-4 h-4 text-primary" />
          </TooltipButton>
        </div>
      )}
    </div>
  );
}
