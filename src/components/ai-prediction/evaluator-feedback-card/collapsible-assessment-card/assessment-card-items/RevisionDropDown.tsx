import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  Label,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui";
import { HelpCircle } from "lucide-react";

interface RevisionDropDownProps {
  revisedLabel: string;
  setRevisedLabel: (label: string) => void;
}

export function RevisionDropdown({
  revisedLabel,
  setRevisedLabel,
}: RevisionDropDownProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <Label
          htmlFor="revised-label"
          className="text-sm font-medium text-gray-700"
        >
          Revised Classification <span className="text-destructive">*</span>
        </Label>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <HelpCircle className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600 cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="text-sm">
                Select the classification you believe best represents this
                project`&apos;`s success potential based on your expert
                evaluation.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <Select value={revisedLabel} onValueChange={setRevisedLabel}>
        <SelectTrigger id="revised-label">
          <SelectValue placeholder="Select revised classification..." />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="likely-successful">Likely Successful</SelectItem>
          <SelectItem value="moderate-risk">Moderate Risk</SelectItem>
          <SelectItem value="at-risk">At Risk</SelectItem>
          <SelectItem value="needs-revision">Needs Revision</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
