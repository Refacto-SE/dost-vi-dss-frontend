import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui";
import { BarChartHorizontal, HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SectorFactorAnalytics } from "@/hooks/dashboard/use-sector-factors/useSectorFactors";
import { SUCCESS_LABEL_BADGE_CLASSES } from "@/utils/classification";

interface TopFactorsProps {
  factorsList: SectorFactorAnalytics[];
  selectedSector: string;
  activeSectorInfo?: { sector: string } | null;
}

export function TopFactorsBarGraph({
  factorsList,
  selectedSector,
  activeSectorInfo,
}: TopFactorsProps) {
  const ringStyle = (factor: SectorFactorAnalytics) => {
    const highEnd = factor.high_pct;
    const mediumEnd = factor.high_pct + factor.medium_pct;

    return {
      background: `conic-gradient(var(--chart-factor-high) 0% ${highEnd}%, var(--chart-factor-medium) ${highEnd}% ${mediumEnd}%, var(--chart-factor-low) ${mediumEnd}% 100%)`,
    };
  };

  return (
    <div id="dash-factor-graph">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChartHorizontal className="h-5 w-5 text-primary" />
            Top Success Factors
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-help" />
                </TooltipTrigger>
                <TooltipContent className="max-w-sm bg-background text-foreground border shadow-lg px-3 py-2.5">
                  <div className="space-y-2 text-xs leading-relaxed">
                    <p>
                      Each ring shows the distribution of classification labels
                      across projects for this factor.
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-sm bg-green-500" />
                      <span>High: Strong alignment / Highly viable</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
                      <span>Medium: Moderate alignment / Acceptable gaps</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-sm bg-red-500" />
                      <span>Low: Weak alignment / Needs attention</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Hover over a factor row to see exact counts.
                    </p>
                  </div>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </CardTitle>
          <CardDescription>
            {selectedSector === "All Sectors"
              ? "Factors with highest impact on project success"
              : `Factor performance for ${
                  activeSectorInfo?.sector || selectedSector
                }`}
          </CardDescription>
        </CardHeader>

        <CardContent>
          {factorsList.length === 0 ? (
            <div className="flex h-[300px] flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/70 text-slate-600">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 ring-1 ring-blue-100">
                <BarChartHorizontal className="h-7 w-7 text-[#0033A0]" />
              </div>
              <p className="text-lg font-semibold tracking-tight text-slate-900">
                No Factors Available
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Factor insights will appear once evaluations are available.
              </p>
            </div>
          ) : (
            <div className="h-[300px] overflow-y-auto flex flex-col gap-2">
              <div className="space-y-1.5">
                {factorsList.map((factor) => (
                  <div
                    key={factor.factor_name}
                    className="grid grid-cols-[1fr_auto_auto] items-center gap-2 rounded-md border bg-muted/10 px-2 py-1.5"
                    title={`High: ${factor.high_count} | Medium: ${factor.medium_count} | Low: ${factor.low_count}`}
                  >
                    <div className="min-w-0">
                      <p className="text-[13px] leading-tight font-medium text-foreground wrap-break-words whitespace-normal">
                        {factor.factor_name}
                      </p>
                    </div>

                    <div
                      className="relative h-8 w-8 rounded-full"
                      style={ringStyle(factor)}
                      role="img"
                      aria-label={`${factor.factor_name} distribution: High ${factor.high_count}, Medium ${factor.medium_count}, Low ${factor.low_count}`}
                    >
                      <div className="absolute inset-1 rounded-full bg-background" />
                    </div>
                    <Badge
                      variant="outline"
                      className={
                        SUCCESS_LABEL_BADGE_CLASSES[factor.dominant_label]
                      }
                    >
                      {factor.dominant_label}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
