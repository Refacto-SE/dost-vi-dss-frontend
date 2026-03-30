import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import {
  ContributingFactor,
  factors,
  ProjectProposal,
} from "@/types/prediction";
import { Button } from "@/components/ui";

interface AssessmentReasonsProps {
  proposal: ProjectProposal;
  contributingFactors: ContributingFactor[];
}

export function AssessmentReasons({
  proposal,
  contributingFactors,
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
    <div className="space-y-3">
      <div className="flex items-center gap-1.5">
        <Label className="text-sm font-medium text-gray-700">
          Reasons for My Assessment <span className="text-destructive">*</span>
        </Label>
      </div>
      <p className="text-sm">
        Select how strongly each factor influenced your assessment of{" "}
        <strong>{proposal.title}</strong>.
      </p>

      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="grid grid-cols-[1fr_repeat(3,minmax(0,1fr))] gap-3 px-6 py-3 bg-gray-50 border-b border-gray-200">
          <div></div>
          <div className="text-center">
            <div className="text-xs font-medium text-gray-600">&lt; 30</div>
          </div>
          <div className="text-center">
            <div className="text-xs font-medium text-gray-600">31-99</div>
          </div>
          <div className="text-center">
            <div className="text-xs font-medium text-gray-600">100</div>
          </div>
        </div>

        {factors.map((factor, idx) => (
          <div
            key={factor}
            className={`grid grid-cols-[1fr_repeat(3,minmax(0,1fr))] gap-5 px-6 py-2 items-center ${
              idx !== factors.length - 1 ? "border-b border-gray-100" : ""
            }`}
          >
            <div className="text-sm font-medium text-gray-700 pr-4">
              {factor}
            </div>
            <Button
              variant={scores[factor] === "low" ? "default" : "outline"}
              className={`h-10 transition-all ${
                scores[factor] === "low"
                  ? "bg-[#CE1126] hover:bg-[#CE1126]/90 text-white border-[#CE1126]"
                  : "border-gray-300 hover:border-[#CE1126] hover:bg-[#CE1126]/5 text-gray-700"
              }`}
              onClick={() => handleChange(factor, "low")}
            >
              Low
            </Button>
            <Button
              variant={scores[factor] === "medium" ? "default" : "outline"}
              className={`h-10 transition-all ${
                scores[factor] === "medium"
                  ? "bg-[#FCD116] hover:bg-[#FCD116]/90 text-gray-900 border-[#FCD116]"
                  : "border-gray-300 hover:border-[#FCD116] hover:bg-[#FCD116]/10 text-gray-700"
              }`}
              onClick={() => handleChange(factor, "medium")}
            >
              Medium
            </Button>
            <Button
              variant={scores[factor] === "high" ? "default" : "outline"}
              className={`h-10 transition-all ${
                scores[factor] === "high"
                  ? "bg-green-600 hover:bg-green-700 text-white border-green-600"
                  : "border-gray-300 hover:border-green-600 hover:bg-green-50 text-gray-700"
              }`}
              onClick={() => handleChange(factor, "high")}
            >
              High
            </Button>
          </div>
        ))}
      </div>

      {Object.keys(scores).length > 0 && (
        <div className="flex flex-wrap gap-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <span className="text-sm font-medium text-gray-700">Selected:</span>
          {Object.entries(scores).map(([factor, score]) => (
            <Badge
              key={factor}
              className={`text-xs font-medium ${
                score === "low"
                  ? "bg-[#CE1126]/10 text-[#CE1126] border-[#CE1126]/20"
                  : score === "medium"
                    ? "bg-[#FCD116]/20 text-gray-900 border-[#FCD116]/30"
                    : "bg-green-100 text-green-700 border-green-200"
              }`}
              variant="outline"
            >
              {factor}: {score.charAt(0).toUpperCase() + score.slice(1)}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
