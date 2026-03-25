import { Card } from "@/components/ui";
import { AssessmentCard } from "./collapsible-assessment-card";
import { ProjectProposal } from "@/types/prediction";

interface EvalFeedbackProps {
  proposal: ProjectProposal;
}

export function EvalFeedback({ proposal }: EvalFeedbackProps) {
  return (
    <div>
      <Card
        id="prediction-eval-feedback"
        className="border-gray-200 bg-white shadow-sm"
      >
        <AssessmentCard />
      </Card>
    </div>
  );
}
