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
          <Label className="text-sm font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#FCD116]"></div>
            Moderate Risk Threshold
          </Label>
          <p className="text-xs text-muted-foreground">
            Projects with success rate {thresholds.moderateRiskMin}% –{" "}
            {thresholds.likelySuccessfulMin - 1}% are moderate risk
          </p>
        </div>
        <Badge className="bg-[#FCD116]/20 text-yellow-800 hover:bg-[#FCD116]/20 text-sm px-2 py-0.5">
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

      <div className="flex justify-between text-[11px] text-muted-foreground">
        <span>{minValue}%</span>
        <span>{maxValue}%</span>
      </div>
    </div>
  );
}
