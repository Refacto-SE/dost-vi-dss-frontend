import React from "react";
import { CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CollapsibleTrigger } from "@/components/ui/collapsible";
import { CheckCircle, ChevronUp, MessageSquare, Info } from "lucide-react";

interface FeedbackHeaderProps {
  feedbackOpen: boolean;
  feedbackSubmitted: boolean;
}

export function FeedbackHeader({
  feedbackOpen,
  feedbackSubmitted,
}: FeedbackHeaderProps) {
  return (
    <CardHeader className="pb-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare className="w-5 h-5 text-accent" />
            <CardTitle className="text-primary">
              Improve These Recommendations
            </CardTitle>
            {feedbackSubmitted && (
              <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                <CheckCircle className="w-3 h-3 mr-1" />
                Feedback Submitted
              </Badge>
            )}
          </div>
          <CardDescription className="text-sm">
            Help us improve AI recommendations by sharing your expert insights
          </CardDescription>
        </div>
        {!feedbackSubmitted && (
          <CollapsibleTrigger asChild>
            <Button
              variant="outline"
              size="default"
              className="border-accent text-yellow-900 cursor-pointer hover:bg-accent/5"
            >
              {feedbackOpen ? (
                <>
                  <ChevronUp className="w-4 h-4 mr-2" />
                  Close
                </>
              ) : (
                <>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Submit Correction or Suggestion
                </>
              )}
            </Button>
          </CollapsibleTrigger>
        )}
      </div>
    </CardHeader>
  );
}

export function FeedbackInfoBanner() {
  return (
    <div className="p-3 bg-amber-50 rounded-md border border-amber-100 flex items-start gap-2 mt-4">
      <Info className="w-4 h-4 text-amber-600 mt-0.5 shrink-0" />
      <p className="text-sm text-gray-600">
        Your expertise helps refine future recommendations. Select
        recommendations that need improvement and specify the type of issues.
      </p>
    </div>
  );
}
