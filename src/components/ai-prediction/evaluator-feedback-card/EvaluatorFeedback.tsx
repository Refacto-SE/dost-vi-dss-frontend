import { AssessmentCard } from "./collapsible-assessment-card";
import { ContributingFactor, ProjectProposal } from "@/types/prediction";
import { type FeedbackStateInfo } from "@/types/evaluation";

interface EvalFeedbackProps {
  projectId: string;
  proposal: ProjectProposal;
  contributingFactors: ContributingFactor[];
  feedbackState?: FeedbackStateInfo | null;
}

export function EvaluatorFeedbackCard({
  projectId,
  proposal,
  contributingFactors,
  feedbackState,
}: EvalFeedbackProps) {
  return (
    <div id="prediction-eval-feedback">
      <AssessmentCard
        key={projectId}
        projectId={projectId}
        proposal={proposal}
        contributingFactors={contributingFactors}
        feedbackState={feedbackState}
      />
    </div>
  );
}
