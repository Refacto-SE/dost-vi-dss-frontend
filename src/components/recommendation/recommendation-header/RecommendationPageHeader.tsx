import { Lightbulb } from "lucide-react";

export function RecommendationPageHeader() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2 mb-2">
        <Lightbulb className="w-8 h-8 text-accent" />
        <h1 className="text-3xl font-bold text-primary">
          AI-Generated Recommendations
        </h1>
      </div>
      <p className="text-muted-foreground">
        Actionable insights to improve your project&apos;s success probability
      </p>
    </div>
  );
}
