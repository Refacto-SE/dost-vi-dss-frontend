import { Badge, Label } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";
import { AlertCircle } from "lucide-react";

interface RiskThresholdProps {
  thresholds: ThresholdSettings;
}

export function RiskThreshold({ thresholds }: RiskThresholdProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-base font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            At Risk Threshold
          </Label>
          <p className="text-sm text-muted-foreground">
            Projects with success rate {thresholds.atRiskMin}% –{" "}
            {thresholds.moderateRiskMin - 1}% are at risk
          </p>
        </div>
        <Badge className="bg-orange-500/10 text-orange-600 hover:bg-orange-500/10 text-lg px-4 py-1">
          {thresholds.atRiskMin}% - {thresholds.moderateRiskMin - 1}%
        </Badge>
      </div>
      <div className="p-4 bg-orange-500/5 rounded-lg border border-orange-500/20">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-orange-600">
            <p className="font-medium">Automatic Classification</p>
            <p className="mt-1">
              This threshold marks projects that are still viable but need close
              monitoring and intervention.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
