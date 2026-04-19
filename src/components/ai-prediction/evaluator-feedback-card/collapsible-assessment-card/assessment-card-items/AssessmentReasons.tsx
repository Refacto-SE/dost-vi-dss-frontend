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
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-white">
      {FEEDBACK_ASPECTS.map((aspect, idx) => (
        <div
          key={aspect.field}
          className={`grid grid-cols-[minmax(11rem,1fr)_repeat(3,minmax(0,5rem))] items-center gap-2 px-4 py-2.5 ${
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
            variant={
              selectedLabels[aspect.field] === "Low" ? "default" : "outline"
            }
            className={`h-10 transition-all ${
              selectedLabels[aspect.field] === "Low"
                ? "bg-[#CE1126] hover:bg-[#CE1126]/90 text-white border-[#CE1126]"
                : "border-slate-300 text-slate-700 hover:border-[#CE1126] hover:bg-[#CE1126]/5"
            }`}
            onClick={() => onLabelChange(aspect.field, "Low")}
          >
            Low
          </Button>
          <Button
            type="button"
            disabled={disabled}
            size="sm"
            variant={
              selectedLabels[aspect.field] === "Medium" ? "default" : "outline"
            }
            className={`h-10 transition-all ${
              selectedLabels[aspect.field] === "Medium"
                ? "bg-[#FCD116] hover:bg-[#FCD116]/90 text-gray-900 border-[#FCD116]"
                : "border-slate-300 text-slate-700 hover:border-[#FCD116] hover:bg-[#FCD116]/10"
            }`}
            onClick={() => onLabelChange(aspect.field, "Medium")}
          >
            Medium
          </Button>
          <Button
            type="button"
            disabled={disabled}
            size="sm"
            variant={
              selectedLabels[aspect.field] === "High" ? "default" : "outline"
            }
            className={`h-10 transition-all ${
              selectedLabels[aspect.field] === "High"
                ? "bg-green-600 hover:bg-green-700 text-white border-green-600"
                : "border-slate-300 text-slate-700 hover:border-green-600 hover:bg-green-50"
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
