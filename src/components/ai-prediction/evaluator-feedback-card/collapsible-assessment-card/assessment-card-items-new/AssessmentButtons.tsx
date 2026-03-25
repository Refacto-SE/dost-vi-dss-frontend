import { Button } from "@/components/ui";
import { Send } from "lucide-react";

interface AssessmentButtonProps {
  setFeedbackChoice: (choice: "agree" | "disagree" | null) => void;
  setRevisedLabel: (label: string) => void;
  setAssessmentReasons: (reasons: string[]) => void;
  handleFeedbackSubmit: () => void;
}

export function AssessmentButtons({
  setFeedbackChoice,
  setRevisedLabel,
  setAssessmentReasons,
  handleFeedbackSubmit,
}: AssessmentButtonProps) {
  return (
    <div className="flex gap-2">
      <Button
        onClick={handleFeedbackSubmit}
        className="flex-1 bg-primary hover:bg-primary/90"
      >
        <Send className="w-4 h-4 mr-2" />
        Submit Feedback
      </Button>
      <Button
        onClick={() => {
          setFeedbackChoice(null);
          setRevisedLabel("");
          setAssessmentReasons([]);
        }}
        variant="outline"
        className="px-6"
      >
        Cancel
      </Button>
    </div>
  );
}
