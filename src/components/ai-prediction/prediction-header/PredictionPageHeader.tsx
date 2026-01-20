import { Brain } from "lucide-react";

export function PredictionPageHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Brain className="w-6 h-6 text-[#0033A0]" />
        <h1 className="text-2xl font-bold text-[#0033A0]">
          AI Evaluation Result
        </h1>
      </div>
      <p className="text-muted-foreground">
        Comprehensive AI analysis of project proposal success probability
      </p>
    </div>
  );
}
