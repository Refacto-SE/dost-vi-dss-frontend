import { Badge, Label, Slider } from "@/components/ui";
import { ThresholdSettings } from "@/types/settings";

interface HighThresholdProps {
  thresholds: ThresholdSettings;
  setThresholds: (settings: ThresholdSettings) => void;
}

export function HighThreshold({
  thresholds,
  setThresholds,
}: HighThresholdProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Label className="text-base font-semibold flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            High Success Threshold
          </Label>
          <p className="text-sm text-muted-foreground">
            Projects with success rate ≥ {thresholds.likelySuccessfulMin}% are
            considered highly successful
          </p>
        </div>
        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-base px-2 py-0.5">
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
        min={50}
        max={100}
        step={1}
        className="w-full cursor-pointer"
      />

      <div className="flex justify-between text-xs text-muted-foreground">
        <span>50%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
