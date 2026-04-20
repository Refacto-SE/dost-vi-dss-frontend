import { Badge, Label, Slider } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";

interface RiskThresholdProps {
  thresholds: ThresholdSettings;
  setThresholds: (settings: ThresholdSettings) => void;
  disabled?: boolean;
}

export function RiskThreshold({
  thresholds,
  setThresholds,
  disabled = false,
}: RiskThresholdProps) {
  const minValue = 30;
  const maxValue = Math.max(minValue, thresholds.moderateRiskMin - 1);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-sm font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-orange-500"></div>
            At Risk Threshold
          </Label>
          <p className="text-xs text-muted-foreground">
            Projects with success rate {thresholds.atRiskMin}% –{" "}
            {thresholds.moderateRiskMin - 1}% are at risk
          </p>
        </div>
        <Badge className="bg-orange-500/10 text-orange-700 hover:bg-orange-500/10 text-sm px-2 py-0.5">
          {thresholds.atRiskMin}% - {thresholds.moderateRiskMin - 1}%
        </Badge>
      </div>

      <Slider
        value={[thresholds.atRiskMin]}
        onValueChange={(value) =>
          setThresholds({
            ...thresholds,
            atRiskMin: value[0],
          })
        }
        min={minValue}
        max={maxValue}
        step={1}
        disabled={disabled}
        className={`w-full ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      />

      <div className="flex justify-between text-[11px] text-muted-foreground">
        <span>{minValue}%</span>
        <span>{maxValue}%</span>
      </div>
    </div>
  );
}
