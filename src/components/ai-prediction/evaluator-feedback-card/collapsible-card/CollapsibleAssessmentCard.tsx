import { Button, CardContent } from "@/components/ui";
import { Collapsible, CollapsibleContent } from "@radix-ui/react-collapsible";
import { Info, ThumbsUp, ThumbsDown, Send } from "lucide-react";
import { Label } from "recharts";
import {
  AssessmentButtons,
  AssessmentReasons,
  EvalComment,
  RevisionDropdown,
} from "./assessment-card";
import { useState } from "react";
import { CollapsibleAssessmentHeader } from "./CollabsibleAssessmentHeader";
import { toast } from "sonner";

export function AssessmentCard() {
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [otherReason, setOtherReason] = useState("");
  const [evaluatorComment, setEvaluatorComment] = useState("");
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);
  const [feedbackChoice, setFeedbackChoice] = useState<
    "agree" | "disagree" | null
  >(null);
  const [revisedLabel, setRevisedLabel] = useState("");
  const [assessmentReasons, setAssessmentReasons] = useState<string[]>([]);

  const handleAgree = () => {
    setFeedbackChoice("agree");
    toast.success(
      "Feedback recorded! Thank you for confirming the AI prediction."
    );
    setFeedbackSubmitted(true);
    setTimeout(() => {
      setFeedbackOpen(false);
      setFeedbackChoice(null);
    }, 1000);
  };

  const handleReasonToggle = (reason: string) => {
    setAssessmentReasons((prev: string[]) =>
      prev.includes(reason)
        ? prev.filter((r) => r !== reason)
        : [...prev, reason]
    );
  };

  const handleFeedbackSubmit = () => {
    if (
      feedbackChoice === "disagree" &&
      (!revisedLabel || assessmentReasons.length === 0)
    ) {
      alert(
        "Please provide a revised classification and select at least one assessment reason"
      );
      return;
    }

    toast.success("Correction submitted! Thank you for improving AI accuracy.");
    setFeedbackSubmitted(true);
    setFeedbackOpen(false);

    setTimeout(() => {
      setFeedbackChoice(null);
      setAssessmentReasons([]);
      setOtherReason("");
      setEvaluatorComment("");
    }, 500);
  };

  return (
    <div>
      <Collapsible open={feedbackOpen} onOpenChange={setFeedbackOpen}>
        <CollapsibleAssessmentHeader
          feedbackSubmitted={feedbackSubmitted}
          feedbackOpen={feedbackOpen}
        />
        <CollapsibleContent>
          <CardContent className="space-y-5 pt-0 border-t">
            <div className="p-3 bg-blue-50 rounded-md border border-blue-100 flex items-start gap-2 mt-4">
              <Info className="w-4 h-4 text-[#0033A0] mt-0.5 flex-shrink-0" />
              <p className="text-sm text-gray-600">
                Your feedback helps the AI learn and improve future predictions.
                Your input is valuable for continuous system improvement.
              </p>
            </div>

            {!feedbackChoice && (
              <div className="space-y-3">
                <Label className="text-base font-medium text-gray-900">
                  Do you agree with the AI`&apos;`s prediction?
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  <Button
                    onClick={handleAgree}
                    className="bg-[#0033A0] hover:bg-[#0033A0]/90 h-auto py-3 justify-start"
                  >
                    <ThumbsUp className="w-4 h-4 mr-2 flex-shrink-0" />
                    <div className="text-left">
                      <div className="font-medium">Agree</div>
                      <div className="text-xs opacity-90">
                        Prediction is accurate
                      </div>
                    </div>
                  </Button>
                  <Button
                    onClick={() => setFeedbackChoice("disagree")}
                    variant="outline"
                    className="border-[#CE1126] text-[#CE1126] hover:bg-[#CE1126]/5 h-auto py-3 justify-start"
                  >
                    <ThumbsDown className="w-4 h-4 mr-2 flex-shrink-0" />
                    <div className="text-left">
                      <div className="font-medium">Disagree / Correct</div>
                      <div className="text-xs opacity-90">
                        Submit correction
                      </div>
                    </div>
                  </Button>
                </div>
              </div>
            )}

            {feedbackChoice === "disagree" && (
              <div className="space-y-5 border-t pt-5">
                <div className="space-y-4">
                  <RevisionDropdown
                    revisedLabel={revisedLabel}
                    setRevisedLabel={setRevisedLabel}
                  />
                  <AssessmentReasons
                    assessmentReasons={assessmentReasons}
                    handleReasonToggle={handleReasonToggle}
                    otherReason={otherReason}
                  />
                  <EvalComment
                    evaluatorComment={evaluatorComment}
                    setEvaluatorComment={setEvaluatorComment}
                  />
                </div>
                <AssessmentButtons
                  setOtherReason={setOtherReason}
                  setEvaluatorComment={setEvaluatorComment}
                  setFeedbackChoice={setFeedbackChoice}
                  setRevisedLabel={setRevisedLabel}
                  setAssessmentReasons={setAssessmentReasons}
                  handleFeedbackSubmit={handleFeedbackSubmit}
                />
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
