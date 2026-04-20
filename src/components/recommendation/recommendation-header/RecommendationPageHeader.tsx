import { Lightbulb } from "lucide-react";

export function RecommendationPageHeader() {
  return (
    <div className="text-center min-w-0 max-w-full px-1">
      <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-yellow-50 ring-1 ring-yellow-100">
          <Lightbulb className="h-5 w-5 text-yellow-700" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-primary wrap-break-word text-balance max-w-full">
          AI-Generated Recommendations
        </h1>
      </div>
      <p className="text-slate-600 text-sm sm:text-base wrap-break-word text-pretty max-w-prose mx-auto">
        Actionable insights to improve your project&apos;s success probability
      </p>
    </div>
  );
}
