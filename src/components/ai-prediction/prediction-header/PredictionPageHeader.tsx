import { Brain } from "lucide-react";

export function PredictionPageHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Brain className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold text-primary">
          AI Evaluation Result
        </h1>
      </div>
      <p className="text-muted-foreground">
        Comprehensive AI analysis of project proposal success probability
      </p>
    </div>
  );
}
