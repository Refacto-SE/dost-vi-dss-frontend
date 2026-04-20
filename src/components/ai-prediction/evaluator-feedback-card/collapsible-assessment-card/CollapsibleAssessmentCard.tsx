import {
  Alert,
  AlertDescription,
  CardContent,
  Label,
  Card,
} from "@/components/ui";
import { Collapsible, CollapsibleContent } from "@radix-ui/react-collapsible";
import {
  AlertCircle,
  CheckCircle,
  Info,
  ThumbsDown,
  ThumbsUp,
  Loader2,
} from "lucide-react";
import { AssessmentButtons, AssessmentReasons } from "./assessment-card-items";
import { useState } from "react";
import { CollapsibleAssessmentHeader } from "./CollapsibleAssessmentHeader";
import { toast } from "sonner";
import { ContributingFactor } from "@/types/prediction";
import { useAuth } from "@/contexts/auth.context";
import { useSubmitEvaluationFeedback } from "@/hooks/prediction-feedback";
import {
  buildAlreadySubmittedFeedbackState,
  buildEvaluationFeedbackPayload,
  createSelectedLabelsFromFactors,
  FeedbackStatus,
  getFeedbackStatusFromState,
  getFeedbackSubmitErrorMessage,
  isFeedbackFormComplete,
  type SelectedFeedbackLabels,
} from "../evaluatorFeedback.helpers";
import { getErrorStatusCode } from "@/lib/errors";
import { type SuccessLabel } from "@/utils/classification";
import { type FeedbackStateInfo } from "@/types/evaluation";

interface AssessmentCardProps {
  projectId: string;
  contributingFactors: ContributingFactor[];
  feedbackState?: FeedbackStateInfo | null;
}

export function AssessmentCard({
  projectId,
  contributingFactors,
  feedbackState,
}: AssessmentCardProps) {
  const { user } = useAuth();
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [localFeedbackStatus, setLocalFeedbackStatus] =
    useState<FeedbackStatus>("idle");
  const [localFeedbackState, setLocalFeedbackState] =
    useState<FeedbackStateInfo | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [feedbackIntent, setFeedbackIntent] = useState<
    "agree" | "disagree" | null
  >(null);
  const [selectedLabels, setSelectedLabels] = useState<SelectedFeedbackLabels>(
    () => createSelectedLabelsFromFactors(contributingFactors)
  );

  const submitFeedbackMutation = useSubmitEvaluationFeedback(projectId);
  const canSubmitFeedback =
    user?.role === "ADMIN" || user?.role === "EVALUATOR";

  const effectiveFeedbackState = localFeedbackState ?? feedbackState;
  const effectiveServerStatus = getFeedbackStatusFromState(
    effectiveFeedbackState
  );

  const feedbackStatus: FeedbackStatus =
    effectiveServerStatus !== "idle"
      ? effectiveServerStatus
      : localFeedbackStatus;

  if (!canSubmitFeedback) {
    return null;
  }

  const isLocked =
    feedbackStatus !== "idle" || submitFeedbackMutation.isPending;
  const showDetailedForm = feedbackIntent === "disagree";
  const isSubmitDisabled =
    submitFeedbackMutation.isPending ||
    isLocked ||
    (showDetailedForm && !isFeedbackFormComplete(selectedLabels));

  const handleLabelChange = (
    field: keyof SelectedFeedbackLabels,
    label: SuccessLabel
  ) => {
    setSubmitError(null);
    setSelectedLabels((current) => ({
      ...current,
      [field]: label,
    }));
  };

  const handleFeedbackIntent = async (intent: "agree" | "disagree") => {
    setSubmitError(null);
    setFeedbackIntent(intent);

    if (intent === "agree") {
      await handleFeedbackSubmit();
    }
  };

  const handleFeedbackSubmit = async () => {
    setSubmitError(null);

    if (isLocked) {
      return;
    }

    if (
      feedbackIntent === "disagree" &&
      !isFeedbackFormComplete(selectedLabels)
    ) {
      setSubmitError(
        "Please select a label for all six factors before submitting."
      );
      return;
    }

    try {
      const payload = buildEvaluationFeedbackPayload(selectedLabels);
      const response = await submitFeedbackMutation.mutateAsync(payload);

      const nextFeedbackState = response.data.feedback_state;
      if (!nextFeedbackState) {
        throw new Error("Feedback state is missing from the server response.");
      }
      const nextStatus = getFeedbackStatusFromState(nextFeedbackState);

      setLocalFeedbackState(nextFeedbackState);
      setLocalFeedbackStatus(nextStatus === "idle" ? "submitted" : nextStatus);
      setFeedbackOpen(false);
      setFeedbackIntent(null);
      toast.success(response.data.message);
    } catch (error) {
      const statusCode = getErrorStatusCode(error);
      const message = getFeedbackSubmitErrorMessage(error);

      toast.error(message);

      if (statusCode === 409) {
        setLocalFeedbackState(buildAlreadySubmittedFeedbackState());
        setLocalFeedbackStatus("already-submitted");
        setFeedbackOpen(false);
        setFeedbackIntent(null);
        return;
      }

      setSubmitError(message);
      if (feedbackIntent === "agree") {
        setFeedbackIntent(null);
      }
    }
  };

  const submittedAt = effectiveFeedbackState?.submitted_at;
  const submittedDateLabel = submittedAt
    ? new Date(submittedAt).toLocaleString()
    : null;

  if (feedbackStatus !== "idle") {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm">
        <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
        <span>
          Feedback submitted
          {submittedDateLabel ? ` on ${submittedDateLabel}` : ""}
        </span>
      </div>
    );
  }

  return (
    <Card className="gap-4 border-slate-200/80 bg-white py-0 shadow-sm">
      <Collapsible open={feedbackOpen} onOpenChange={setFeedbackOpen}>
        <CollapsibleAssessmentHeader
          feedbackStatus={feedbackStatus}
          feedbackOpen={feedbackOpen}
        />
        <CollapsibleContent>
          <CardContent className="space-y-6 border-t border-slate-200/80 px-5 py-6">
            {(!feedbackIntent || feedbackIntent === "agree") && (
              <div className="flex flex-col gap-2.5 rounded-lg border border-slate-200/80 bg-slate-50/50 px-4 py-3 animate-in fade-in duration-300 md:flex-row md:items-center md:justify-between md:gap-4">
                <div className="flex items-start gap-2 text-slate-600 md:flex-1">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-slate-700">
                      Quick feedback
                    </p>
                    <p className="text-sm leading-6 text-slate-600">
                      Tell us if this prediction looks right.
                    </p>
                  </div>
                </div>

                <div className="w-full md:w-auto md:shrink-0">
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:min-w-72">
                    <button
                      type="button"
                      className="flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-md border border-emerald-200/80 bg-emerald-50/70 px-3 py-1.5 text-sm font-medium text-emerald-800 transition-all duration-150 hover:border-emerald-300 hover:bg-emerald-100/80 disabled:cursor-not-allowed disabled:opacity-50"
                      onClick={() => void handleFeedbackIntent("agree")}
                      disabled={submitFeedbackMutation.isPending}
                    >
                      <div className="flex items-center gap-1.5">
                        {submitFeedbackMutation.isPending &&
                        feedbackIntent === "agree" ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <ThumbsUp className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {submitFeedbackMutation.isPending &&
                          feedbackIntent === "agree"
                            ? "Submitting..."
                            : "Helpful"}
                        </span>
                      </div>
                      <span className="text-xs font-normal text-emerald-700/70">
                        Looks right
                      </span>
                    </button>
                    <button
                      type="button"
                      className="flex cursor-pointer flex-col items-center justify-center gap-0.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                      onClick={() => handleFeedbackIntent("disagree")}
                      disabled={submitFeedbackMutation.isPending}
                    >
                      <div className="flex items-center gap-1.5">
                        <ThumbsDown className="h-3.5 w-3.5" />
                        <span>Not helpful</span>
                      </div>
                      <span className="text-xs font-normal text-slate-400">
                        Needs review
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {submitError && (!feedbackIntent || feedbackIntent === "agree") && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{submitError}</AlertDescription>
              </Alert>
            )}

            {showDetailedForm && (
              <div className="space-y-5 rounded-xl border border-slate-200/80 bg-white/80 p-4 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="space-y-1.5">
                  <Label className="text-base font-medium text-foreground">
                    Tell us what changed
                  </Label>
                  <p className="text-sm text-slate-500">
                    Only update the factors that need a different label.
                  </p>
                </div>

                {submitError && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{submitError}</AlertDescription>
                  </Alert>
                )}

                <AssessmentReasons
                  selectedLabels={selectedLabels}
                  onLabelChange={handleLabelChange}
                  disabled={isLocked}
                />

                <div className="flex justify-end pt-2">
                  <AssessmentButtons
                    setFeedbackIntent={setFeedbackIntent}
                    handleFeedbackSubmit={handleFeedbackSubmit}
                    isSubmitting={submitFeedbackMutation.isPending}
                    isSubmitDisabled={isSubmitDisabled}
                  />
                </div>
              </div>
            )}
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
