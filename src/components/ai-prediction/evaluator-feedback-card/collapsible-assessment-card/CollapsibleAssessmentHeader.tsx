import {
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
} from "@/components/ui";
import { CollapsibleTrigger } from "@radix-ui/react-collapsible";
import { Brain, Badge, CheckCircle, ChevronUp } from "lucide-react";

interface CollapsibleHeaderProps {
  feedbackSubmitted: boolean;
  feedbackOpen: boolean;
}

export function CollapsibleAssessmentHeader({
  feedbackOpen,
  feedbackSubmitted,
}: CollapsibleHeaderProps) {
  return (
    <div className="pb-4">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Brain className="w-5 h-5 text-[#0033A0]" />
              <CardTitle className="text-[#0033A0]">
                Evaluator Feedback & Corrections
              </CardTitle>
              {feedbackSubmitted && (
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Feedback Recorded
                </Badge>
              )}
            </div>
            <CardDescription className="text-sm">
              Help improve AI accuracy by confirming or correcting this
              prediction
            </CardDescription>
          </div>
          <CollapsibleTrigger asChild>
            <Button
              variant="outline"
              size="default"
              disabled={feedbackSubmitted}
              className="border-[#0033A0] text-[#0033A0] hover:bg-[#0033A0]/5"
            >
              {feedbackOpen ? (
                <>
                  <ChevronUp className="w-4 h-4 mr-2" />
                  Close
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  Correct or Give Feedback
                </>
              )}
            </Button>
          </CollapsibleTrigger>
        </div>
      </CardHeader>
    </div>
  );
}
