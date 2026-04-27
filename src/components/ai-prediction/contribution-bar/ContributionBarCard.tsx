import {
  Badge,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui";
import { BarChart3 } from "lucide-react";
import { ContributingFactor } from "@/types/prediction";
import { SUCCESS_LABEL_BADGE_CLASSES } from "@/utils/classification";

export interface ContributionBarProps {
  contributingFactors: ContributingFactor[];
}
export function ContributionBar({ contributingFactors }: ContributionBarProps) {
  return (
    <div>
      <Card className="border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-primary">
            <BarChart3 className="w-5 h-5" />
            Contributing Factors to Success Rate
          </CardTitle>
          <CardDescription>
            AI analysis of key factors influencing the predicted success rate
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              {contributingFactors.map((factor) => (
                <div
                  key={factor.factor}
                  className="flex items-center justify-between gap-3 border-b border-slate-200/70 pb-2 last:border-b-0 last:pb-0"
                >
                  <p className="text-sm font-medium text-foreground">
                    {factor.factor}
                  </p>
                  <Badge
                    variant="outline"
                    className={
                      SUCCESS_LABEL_BADGE_CLASSES[factor.success_label]
                    }
                  >
                    {factor.success_label}
                  </Badge>
                </div>
              ))}
            </div>

            <div className="space-y-1 rounded-md border border-slate-200/70 bg-slate-50/80 p-3 text-sm">
              <p className="font-semibold text-foreground">
                Classification Legend
              </p>
              <p>
                <span className="font-medium text-green-700">High:</span> Strong
                alignment / Highly viable
              </p>
              <p>
                <span className="font-medium text-amber-700">Medium:</span>{" "}
                Moderate alignment / Acceptable with minor gaps
              </p>
              <p>
                <span className="font-medium text-red-700">Low:</span> Weak
                alignment / Significant gaps requiring attention
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
