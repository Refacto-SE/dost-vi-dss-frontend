import { Lightbulb } from "lucide-react";

export function RecommendationPageHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-yellow-50 ring-1 ring-yellow-100">
          <Lightbulb
            className="h-5 w-5 text-yellow-700"
            data-testid="lightbulb-icon"
          />
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-primary">
          AI-Generated Recommendations
        </h1>
      </div>
      <p className="text-slate-600">
        Actionable insights to improve your project&apos;s success probability
      </p>
    </div>
  );
}
