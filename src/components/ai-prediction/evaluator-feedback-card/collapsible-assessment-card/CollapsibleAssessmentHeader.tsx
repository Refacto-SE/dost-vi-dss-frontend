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
    <div className="w-full md:w-1/2 pb-4">
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <Brain className="w-5 h-5 text-primary" />
              <CardTitle className="text-primary">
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
              className="border-primary cursor-pointer text-primary hover:bg-primary/5"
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
