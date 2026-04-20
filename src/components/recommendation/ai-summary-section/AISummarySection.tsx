import { AISummaryInfo } from "@/types/evaluation/evaluation.types";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface AISummarySectionProps {
  aiSummary: AISummaryInfo;
}

export function AISummarySection({ aiSummary }: AISummarySectionProps) {
  const summaryText = aiSummary.content?.trim();

  if (!summaryText) {
    return null;
  }

  return (
    <Card className="tour-ai-insights min-w-0 max-w-full overflow-x-hidden border-primary/20 bg-linear-to-br from-primary/10 via-background to-background">
      <CardContent className="pt-5 pb-5 space-y-3 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <div className="flex shrink-0 items-center justify-center w-6 h-6 rounded-full bg-primary/15">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="text-[11px] sm:text-xs font-semibold tracking-wide sm:tracking-widest uppercase text-primary/70 wrap-break-word">
            AI Insights
          </span>
        </div>
        <p className="text-sm sm:text-[15px] leading-[1.75] sm:leading-[1.8] text-foreground/80 max-h-72 overflow-y-auto overflow-x-hidden pr-1 wrap-break-word hyphens-auto min-w-0">
          {summaryText}
        </p>
      </CardContent>
    </Card>
  );
}
