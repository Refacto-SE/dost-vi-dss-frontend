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
    <Card className="tour-ai-insights border-primary/20 bg-linear-to-br from-primary/10 via-background to-background">
      <CardContent className="pt-5 pb-5 space-y-3">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/15">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
          </div>
          <span className="text-xs font-semibold tracking-widest uppercase text-primary/70">
            AI Insights
          </span>
        </div>
        <p className="text-sm leading-[1.8] text-foreground/80 max-h-72 overflow-y-auto pr-1 wrap-break-word">
          {summaryText}
        </p>
      </CardContent>
    </Card>
  );
}
