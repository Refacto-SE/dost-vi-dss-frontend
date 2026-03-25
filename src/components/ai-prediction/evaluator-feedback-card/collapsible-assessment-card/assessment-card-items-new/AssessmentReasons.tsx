import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { ProjectProposal } from "@/types/prediction";

interface AssessmentReasonsProps {
  proposal: ProjectProposal;
}

const factors = [
  "Technical Viability",
  "Financial Viability",
  "Market Potential",
  "Management Capability",
  "Socio-Economic Impact",
  "Environmental & Health",
];

export function AssessmentReasons({ proposal }: AssessmentReasonsProps) {
  const [scores, setScores] = useState<Record<string, number>>(
    Object.fromEntries(factors.map((f) => [f, 50]))
  );

  const handleChange = (factor: string, value: number) => {
    setScores((prev) => ({ ...prev, [factor]: value }));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-1.5">
        <Label className="text-sm font-medium text-gray-700">
          Reasons for My Assessment <span className="text-[#CE1126]">*</span>
        </Label>
      </div>
      <p className="text-sm">
        Adjust the sliders to indicate how strongly each factor influenced your
        assessment of {proposal.title}.
      </p>
      <p className="text-xs text-gray-500">Move sliders to set percentages</p>
      <div className="space-y-3 p-4 bg-gray-50 rounded-md border border-gray-200">
        {factors.map((factor) => (
          <div key={factor} className="flex items-center gap-3">
            <Label className="text-sm font-medium text-gray-700 w-48">
              {factor}
            </Label>
            <div className="flex-1">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Slider
                      value={[scores[factor]]}
                      min={0}
                      max={100}
                      step={5}
                      onValueChange={(val) => handleChange(factor, val[0])}
                      className="w-full h-6 cursor-pointer"
                    />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      {factor}: {scores[factor]}%
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <span className="text-sm font-medium text-gray-700 w-12 text-right">
              {scores[factor]}%
            </span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        <span className="text-xs text-gray-600">Selected:</span>
        {Object.entries(scores).map(([factor, val]) => (
          <Badge key={factor} variant="secondary" className="text-xs">
            {factor}: {val}%
          </Badge>
        ))}
      </div>
    </div>
  );
}
