import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

export interface LabeledCheckboxProps {
  id: string;
  checked: boolean;
  onCheckedChange: () => void;
  label: React.ReactNode;
  className?: string;
}

export function LabeledCheckbox({
  id,
  checked,
  onCheckedChange,
  label,
  className = "",
}: LabeledCheckboxProps) {
  return (
    <div className={`flex items-start gap-2 ${className}`}>
      <Checkbox id={id} checked={checked} onCheckedChange={onCheckedChange} />
      <label
        htmlFor={id}
        className="text-sm cursor-pointer leading-tight flex-1"
      >
        {label}
      </label>
    </div>
  );
}

export interface LabelWithTooltipProps {
  label: string;
  tooltip: string;
  required?: boolean;
}

export function LabelWithTooltip({
  label,
  tooltip,
  required = false,
}: LabelWithTooltipProps) {
  return (
    <div className="flex items-center gap-1.5">
      <Label className="text-sm font-medium text-gray-700">
        {label} {required && <span className="text-destructive">*</span>}
      </Label>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <HelpCircle className="w-3.5 h-3.5 text-gray-400 hover:text-gray-600 cursor-help" />
          </TooltipTrigger>
          <TooltipContent className="max-w-xs">
            <p className="text-sm">{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
