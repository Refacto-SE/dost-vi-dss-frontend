import { Badge, Label, Slider } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";

interface ModerateThresholdProps {
  thresholds: ThresholdSettings;
  setThresholds: (settings: ThresholdSettings) => void;
  disabled?: boolean;
}

export function ModerateThreshold({
  thresholds,
  setThresholds,
  disabled = false,
}: ModerateThresholdProps) {
  const minValue = thresholds.atRiskMin + 1;
  const maxValue = Math.max(minValue, thresholds.likelySuccessfulMin - 1);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="flex items-center gap-2 text-sm font-semibold text-slate-800">
            <div className="h-3 w-3 rounded-full bg-[#FCD116]" />
            Moderate Risk Threshold
          </Label>
          <p className="text-xs text-slate-600">
          <p className="text-xs text-slate-600">
            Projects with success rate {thresholds.moderateRiskMin}% –{" "}
            {thresholds.likelySuccessfulMin - 1}% are moderate risk
          </p>
        </div>
        <Badge className="border-amber-200 bg-amber-100 px-2 py-0.5 text-sm text-amber-800 hover:bg-amber-100">
        <Badge className="border-amber-200 bg-amber-100 px-2 py-0.5 text-sm text-amber-800 hover:bg-amber-100">
          {thresholds.moderateRiskMin}%
        </Badge>
      </div>

      <Slider
        value={[thresholds.moderateRiskMin]}
        onValueChange={(value) =>
          setThresholds({
            ...thresholds,
            moderateRiskMin: value[0],
          })
        }
        min={minValue}
        max={maxValue}
        step={1}
        disabled={disabled}
        className={`w-full ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      />

      <div className="flex justify-between text-[11px] text-slate-500">
      <div className="flex justify-between text-[11px] text-slate-500">
        <span>{minValue}%</span>
        <span>{maxValue}%</span>
      </div>
    </div>
  );
}
