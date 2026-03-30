import { Card } from "@/components/ui";
import { AssessmentCard } from "./collapsible-assessment-card";
import { ContributingFactor, ProjectProposal } from "@/types/prediction";

interface EvalFeedbackProps {
  proposal: ProjectProposal;
  contributingFactors: ContributingFactor[];
}

export function EvalFeedback({
  proposal,
  contributingFactors,
}: EvalFeedbackProps) {
  return (
    <div>
      <Card className="border-gray-200 bg-white shadow-sm">
        <AssessmentCard
          proposal={proposal}
          contributingFactors={contributingFactors}
        />
      </Card>
    </div>
  );
}
