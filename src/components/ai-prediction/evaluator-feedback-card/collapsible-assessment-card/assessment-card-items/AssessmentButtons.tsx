import { Button } from "@/components/ui";
import { Send, Loader2 } from "lucide-react";

interface AssessmentButtonProps {
  handleFeedbackSubmit: () => void;
  setFeedbackIntent: (intent: "agree" | "disagree" | null) => void;
  isSubmitting: boolean;
  isSubmitDisabled: boolean;
}

export function AssessmentButtons({
  handleFeedbackSubmit,
  setFeedbackIntent,
  isSubmitting,
  isSubmitDisabled,
}: AssessmentButtonProps) {
  return (
    <div className="flex flex-row gap-2 sm:justify-end mt-2 sm:mt-0 w-full">
      <Button
        onClick={() => setFeedbackIntent(null)}
        variant="outline"
        size="sm"
        disabled={isSubmitting}
        className="flex-1 sm:flex-none sm:min-w-24 cursor-pointer"
      >
        Cancel
      </Button>
      <Button
        onClick={handleFeedbackSubmit}
        disabled={isSubmitDisabled}
        size="sm"
        className="flex-2 sm:flex-none sm:min-w-40 bg-primary hover:bg-primary/90 cursor-pointer whitespace-nowrap"
      >
        {isSubmitting ? (
          <Loader2 className="w-4 h-4 mr-1.5 sm:mr-2 animate-spin shrink-0" />
        ) : (
          <Send className="w-4 h-4 mr-1.5 sm:mr-2 shrink-0" />
        )}
        {isSubmitting ? "Submitting..." : "Submit Feedback"}
      </Button>
    </div>
  );
}
