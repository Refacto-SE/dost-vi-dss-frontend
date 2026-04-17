import {
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
  Tooltip,
} from "@radix-ui/react-tooltip";
import { HelpCircle } from "lucide-react";
import { Label, Badge } from "@/components/ui";
import { AssessmentCheckbox } from "./AssessmentCheckbox";

interface AssessmentReasonsProps {
  assessmentReasons: string[];
  handleReasonToggle: (reason: string) => void;
  otherReason: string;
}

export function AssessmentReasons({
  assessmentReasons,
  handleReasonToggle,
  otherReason,
}: AssessmentReasonsProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5">
        <Label className="text-sm font-medium text-gray-700">
          Reasons for My Assessment <span className="text-destructive">*</span>
        </Label>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600 cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="text-sm">
                Check all factors that influenced your assessment. This helps
                the AI understand your evaluation criteria and improve future
                predictions.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <p className="text-xs text-gray-500">
        Select all that apply (at least one required)
      </p>

      <div className="space-y-3 p-4 bg-gray-50 rounded-md border border-gray-200">
        <AssessmentCheckbox
          title={"Financial Aspect"}
          options={[
            { id: "fa1", label: "option 1" },
            { id: "fa2", label: "option 2" },
            { id: "fa3", label: "option 3" },
            { id: "fa4", label: "option 4" },
          ]}
          assessmentReasons={assessmentReasons}
          handleReasonToggle={handleReasonToggle}
        />

        <AssessmentCheckbox
          title={"Project Management"}
          options={[
            { id: "pm1", label: "option 1" },
            { id: "pm2", label: "option 2" },
            { id: "pm3", label: "option 3" },
            { id: "pm4", label: "option 4" },
          ]}
          assessmentReasons={assessmentReasons}
          handleReasonToggle={handleReasonToggle}
        />

        <AssessmentCheckbox
          title={"Technical Aspect"}
          options={[
            { id: "ta1", label: "option 1" },
            { id: "ta2", label: "option 2" },
            { id: "ta3", label: "option 3" },
            { id: "ta4", label: "option 4" },
          ]}
          assessmentReasons={assessmentReasons}
          handleReasonToggle={handleReasonToggle}
        />
      </div>

      {assessmentReasons.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          <span className="text-xs text-gray-600">Selected:</span>
          {assessmentReasons.map((reason) => (
            <Badge key={reason} variant="secondary" className="text-xs">
              {reason === "others"
                ? otherReason || "Others"
                : reason
                    .split("-")
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(" ")}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
