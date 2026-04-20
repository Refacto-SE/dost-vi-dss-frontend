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
          <Label className="text-sm font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#CE1126]"></div>
            Needs Revision Threshold
          </Label>
          <p className="text-xs text-muted-foreground">
            Projects with success rate below {thresholds.atRiskMin}% need
            revision
          </p>
        </div>
        <Badge className="bg-[#CE1126]/10 text-[#CE1126] hover:bg-[#CE1126]/10 text-sm px-2 py-0.5">
          &lt; {thresholds.atRiskMin}%
        </Badge>
      </div>

      <div className="text-[11px] text-muted-foreground">
        Range automatically follows the At Risk minimum.
      </div>
    </div>
  );
}
