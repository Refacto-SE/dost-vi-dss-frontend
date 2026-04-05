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

interface ContributionBarProps {
  contributingFactors: ContributingFactor[];
}
export function ContributionBar({ contributingFactors }: ContributionBarProps) {
  const badgeClassByLabel: Record<ContributingFactor["success_label"], string> =
    {
      High: "bg-green-100 text-green-800 border-green-200",
      Medium: "bg-amber-100 text-amber-800 border-amber-200",
      Low: "bg-red-100 text-red-800 border-red-200",
    };

  return (
    <div>
      <Card className="border-primary/20">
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
                  className="flex items-center justify-between gap-3 border-b pb-2 last:border-b-0 last:pb-0"
                >
                  <p className="text-sm font-medium text-foreground">
                    {factor.factor}
                  </p>
                  <Badge
                    variant="outline"
                    className={badgeClassByLabel[factor.success_label]}
                  >
                    {factor.success_label}
                  </Badge>
                </div>
              ))}
            </div>

            <div className="rounded-md border bg-muted/20 p-3 text-sm space-y-1">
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
