import { Badge, Label, Slider } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";

interface HighThresholdProps {
  thresholds: ThresholdSettings;
  setThresholds: (settings: ThresholdSettings) => void;
  disabled?: boolean;
}

export function HighThreshold({
  thresholds,
  setThresholds,
  disabled = false,
}: HighThresholdProps) {
  const minValue = Math.min(99, thresholds.moderateRiskMin + 1);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-sm font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            Likely Successful Threshold
          </Label>
          <p className="text-xs text-muted-foreground">
            Projects with success rate ≥ {thresholds.likelySuccessfulMin}% are
            likely to succeed
          </p>
        </div>
        <Badge className="bg-green-500/10 text-green-700 hover:bg-green-500/10 text-sm px-2 py-0.5">
          {thresholds.likelySuccessfulMin}%
        </Badge>
      </div>

      <Slider
        value={[thresholds.likelySuccessfulMin]}
        onValueChange={(value) =>
          setThresholds({
            ...thresholds,
            likelySuccessfulMin: value[0],
          })
        }
        min={minValue}
        max={100}
        step={1}
        disabled={disabled}
        className={`w-full ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
      />

      <div className="flex justify-between text-[11px] text-muted-foreground">
        <span>{minValue}%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
