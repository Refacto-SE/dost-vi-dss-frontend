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
          <Label className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <div className="h-3 w-3 rounded-full bg-orange-500" />
            At Risk Threshold
          </Label>
          <p className="text-xs text-slate-600">
            Projects with success rate {thresholds.atRiskMin}% –{" "}
            {thresholds.moderateRiskMin - 1}% are at risk
          </p>
        </div>
        <Badge className="border-orange-200 bg-orange-100 px-2 py-0.5 text-sm text-orange-800 hover:bg-orange-100">
          {thresholds.atRiskMin}%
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

      <div className="flex justify-between text-[11px] text-slate-500">
        <span>{minValue}%</span>
        <span>{maxValue}%</span>
      </div>
    </div>
  );
}
