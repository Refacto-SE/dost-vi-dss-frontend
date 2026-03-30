import { Button } from "@/components/ui";
import {
  FEEDBACK_ASPECTS,
  type SelectedFeedbackLabels,
} from "@/components/ai-prediction/evaluator-feedback-card/evaluatorFeedback.helpers";

interface AssessmentReasonsProps {
  selectedLabels: SelectedFeedbackLabels;
  disabled?: boolean;
  onLabelChange: (
    field: keyof SelectedFeedbackLabels,
    label: "Low" | "Medium" | "High"
  ) => void;
}

export function AssessmentReasons({
  selectedLabels,
  disabled = false,
  onLabelChange,
}: AssessmentReasonsProps) {
  // Temporary Converter for factor scores to new ranges
  const converter = (
    raw: { factor: string; score: number; category: string }[]
  ) =>
    raw.map((item) => ({
      ...item,
      result: item.score < 30 ? "Low" : item.score === 100 ? "High" : "Medium",
    }));

  const convertedValues = converter(contributingFactors);

  const initialScores: Record<string, "low" | "medium" | "high"> =
    Object.fromEntries(
      convertedValues.map((cf) => [
        cf.factor,
        cf.result
          ? (cf.result.toLowerCase() as "low" | "medium" | "high")
          : "medium",
      ])
    );

  const [scores, setScores] =
    useState<Record<string, "low" | "medium" | "high">>(initialScores);

  const handleChange = (factor: string, level: "low" | "medium" | "high") => {
    setScores((prev) => ({ ...prev, [factor]: level }));
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-white">
      {FEEDBACK_ASPECTS.map((aspect, idx) => (
        <div
          key={aspect.field}
          className={`grid grid-cols-[minmax(11rem,1fr)_repeat(3,minmax(0,5rem))] items-center gap-2 px-4 py-2 transition-colors duration-100 hover:bg-slate-50/80 ${
            idx !== FEEDBACK_ASPECTS.length - 1
              ? "border-b border-slate-100"
              : ""
          }`}
        >
          <div className="pr-1.5">
            <div className="text-sm font-medium leading-5 text-slate-700">
              {aspect.label}
            </div>
          </div>
          <Button
            type="button"
            disabled={disabled}
            size="sm"
            variant="outline"
            className={`h-8 cursor-pointer transition-all duration-150 ${
              selectedLabels[aspect.field] === "Low"
                ? "border-red-200 bg-red-100 text-red-800 hover:bg-red-200 shadow-sm"
                : "border-slate-200 bg-white text-slate-500 hover:border-red-200 hover:bg-red-50/60 hover:text-red-700"
            }`}
            onClick={() => onLabelChange(aspect.field, "Low")}
          >
            Low
          </Button>
          <Button
            type="button"
            disabled={disabled}
            size="sm"
            variant="outline"
            className={`h-8 cursor-pointer transition-all duration-150 ${
              selectedLabels[aspect.field] === "Medium"
                ? "border-amber-200 bg-amber-100 text-amber-800 hover:bg-amber-200 shadow-sm"
                : "border-slate-200 bg-white text-slate-500 hover:border-amber-200 hover:bg-amber-50/60 hover:text-amber-700"
            }`}
            onClick={() => onLabelChange(aspect.field, "Medium")}
          >
            Medium
          </Button>
          <Button
            type="button"
            disabled={disabled}
            size="sm"
            variant="outline"
            className={`h-8 cursor-pointer transition-all duration-150 ${
              selectedLabels[aspect.field] === "High"
                ? "border-green-200 bg-green-100 text-green-800 hover:bg-green-200 shadow-sm"
                : "border-slate-200 bg-white text-slate-500 hover:border-green-200 hover:bg-green-50/60 hover:text-green-700"
            }`}
            onClick={() => onLabelChange(aspect.field, "High")}
          >
            High
          </Button>
        </div>
      ))}
    </div>
  );
}
