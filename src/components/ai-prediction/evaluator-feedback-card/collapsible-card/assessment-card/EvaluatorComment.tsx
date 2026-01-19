import { Textarea } from "@/components/ui";
import { Label } from "@radix-ui/react-label";

interface EvalCommentProps {
  evaluatorComment: string;
  setEvaluatorComment: (comment: string) => void;
}

export function EvalComment({
  evaluatorComment,
  setEvaluatorComment,
}: EvalCommentProps) {
  return (
    <div className="space-y-2">
      <Label
        htmlFor="evaluator-comment"
        className="text-sm font-medium text-gray-700"
      >
        Additional Comments (Optional)
      </Label>
      <Textarea
        id="evaluator-comment"
        placeholder="Add any additional context or explanation... (e.g., 'The financial projections are unrealistic based on market analysis')"
        value={evaluatorComment}
        onChange={(e) => setEvaluatorComment(e.target.value)}
        rows={4}
        className="resize-none text-sm"
        maxLength={500}
      />
      <p className="text-xs text-gray-500">
        {evaluatorComment.length}/500 characters
      </p>
    </div>
  );
}
