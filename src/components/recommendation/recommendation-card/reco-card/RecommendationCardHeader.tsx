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
  "Critical Impact": "bg-red-50 text-red-800 border-red-200",
  "High Impact": "bg-orange-50 text-orange-800 border-orange-200",
  "Medium Impact": "bg-yellow-50 text-yellow-800 border-yellow-200",
  "Low Impact": "bg-green-50 text-green-800 border-green-200",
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
    <div className="flex w-full min-w-0 max-w-full flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
      <div className="flex min-w-0 w-full flex-1 items-start gap-3">
        <div
          className={`h-10 w-10 ${recommendation.bgColor} flex shrink-0 items-center justify-center rounded-lg ring-1 ring-slate-200/70`}
        >
          <Icon className={`w-5 h-5 ${recommendation.color}`} />
        </div>
        <div className="min-w-0 w-0 flex-1 basis-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <Badge
              variant="outline"
              className="text-xs max-w-full wrap-break-word"
            >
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
              <CardTitle className="text-lg line-clamp-2 tracking-tight leading-snug wrap-break-word min-w-0 w-full hyphens-none sm:leading-snug">
                {displayData.title}
              </CardTitle>
              <CardDescription className="mt-1 min-w-0 w-full wrap-break-word leading-relaxed hyphens-none">
                {displayData.description}
              </CardDescription>
            </>
          )}
        </div>
      </div>
      {!isEditing && (
        <div className="tour-reco-edit flex w-full shrink-0 items-center justify-end gap-2 sm:w-auto sm:justify-start sm:self-start sm:ml-2">
          <TooltipButton
            tooltip="Edit this recommendation"
            onClick={onEditClick}
            className="h-11 w-11 min-h-11 min-w-11 p-0 cursor-pointer touch-manipulation sm:h-8 sm:w-8 sm:min-h-0 sm:min-w-0"
          >
            <Edit className="w-4 h-4 text-primary" />
          </TooltipButton>
        </div>
      )}
    </div>
  );
}
