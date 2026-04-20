import { Badge, Label } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";

interface NeedsRevisionThresholdProps {
  thresholds: ThresholdSettings;
}

export function NeedsRevisionThreshold({
  thresholds,
}: NeedsRevisionThresholdProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <div className="h-3 w-3 rounded-full bg-destructive" />
            Needs Revision Threshold
          </Label>
          <p className="text-xs text-slate-600">
            Projects with success rate below {thresholds.atRiskMin}% need
            revision
          </p>
        </div>
        <Badge className="whitespace-nowrap border-rose-200 bg-rose-100 px-2 py-0.5 text-sm text-rose-800 hover:bg-rose-100">
          &lt; {thresholds.atRiskMin}%
        </Badge>
      </div>

      <div className="text-[11px] text-slate-500">
        Range automatically follows the At Risk minimum.
      </div>
    </div>
  );
}
