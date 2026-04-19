import { Button } from "@/components/ui";
import { Send } from "lucide-react";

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
    <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
      <Button
        onClick={() => setFeedbackIntent(null)}
        variant="outline"
        size="sm"
        disabled={isSubmitting}
        className="sm:min-w-24"
      >
        Cancel
      </Button>
      <Button
        onClick={handleFeedbackSubmit}
        disabled={isSubmitDisabled}
        size="sm"
        className="min-w-40 bg-primary hover:bg-primary/90"
      >
        <Send className="w-4 h-4 mr-2" />
        {isSubmitting ? "Submitting..." : "Submit Feedback"}
      </Button>
    </div>
  );
}
