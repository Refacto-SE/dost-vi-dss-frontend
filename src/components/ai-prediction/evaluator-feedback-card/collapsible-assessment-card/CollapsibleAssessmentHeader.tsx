import {
  CardHeader,
  CardTitle,
  CardDescription,
  Button,
} from "@/components/ui";
import { CollapsibleTrigger } from "@radix-ui/react-collapsible";
import { Brain, CheckCircle, ChevronUp } from "lucide-react";
import type { FeedbackStatus } from "../evaluatorFeedback.helpers";

interface CollapsibleHeaderProps {
  feedbackStatus: FeedbackStatus;
  feedbackOpen: boolean;
}

export function CollapsibleAssessmentHeader({
  feedbackOpen,
  feedbackStatus,
}: CollapsibleHeaderProps) {
  const isComplete = feedbackStatus !== "idle";
  const statusLabel = isComplete ? "Feedback submitted" : null;

  return (
    <CardHeader className="flex flex-row items-center justify-between px-5 py-4">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Brain className="h-5 w-5 text-primary" />
          <CardTitle className="text-base text-primary">
            Evaluator Feedback
          </CardTitle>
          {statusLabel ? (
            <div className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
              <CheckCircle className="mr-1 h-3 w-3" />
              {statusLabel}
            </div>
          ) : null}
        </div>
        <CardDescription className="text-sm text-slate-500">
          Help improve AI accuracy by sharing your view on this prediction
        </CardDescription>
      </div>

      <CollapsibleTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          disabled={isComplete}
          className="border-primary/20 text-primary hover:bg-primary/5 data-[state=open]:bg-primary/5 cursor-pointer"
        >
          {feedbackOpen ? (
            <>
              <ChevronUp className="mr-2 h-4 w-4" />
              Close
            </>
          ) : (
            <>
              <Brain className="mr-2 h-4 w-4" />
              Give Feedback
            </>
          )}
        </Button>
      </CollapsibleTrigger>
    </CardHeader>
  );
}
