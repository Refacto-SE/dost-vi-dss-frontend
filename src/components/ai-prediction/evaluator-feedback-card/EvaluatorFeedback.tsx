import { AssessmentCard } from "./collapsible-assessment-card";
import { ContributingFactor } from "@/types/prediction";
import { type FeedbackStateInfo } from "@/types/evaluation";

interface EvalFeedbackProps {
  projectId: string;
  contributingFactors: ContributingFactor[];
  feedbackState?: FeedbackStateInfo | null;
}

export function EvaluatorFeedbackCard({
  projectId,
  contributingFactors,
  feedbackState,
}: EvalFeedbackProps) {
  return (
    <div id="prediction-eval-feedback">
      <AssessmentCard
        key={projectId}
        projectId={projectId}
        contributingFactors={contributingFactors}
        feedbackState={feedbackState}
      />
    </div>
  );
}
